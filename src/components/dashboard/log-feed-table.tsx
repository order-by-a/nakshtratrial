'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MoreHorizontal, Bot, Ban } from 'lucide-react';
import { explainPotentialIntrusion } from '@/ai/flows/explain-potential-intrusion';
import { logData as initialLogs } from '@/lib/data';
import type { LogEntry } from '@/types';
import { useApp } from '../providers/app-provider';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Skeleton } from '../ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { statusIcons } from '@/lib/icons';
import { cn } from '@/lib/utils';

type LogFeedTableProps = {
  onRowClick?: (log: LogEntry) => void;
};

export function LogFeedTable({ onRowClick }: LogFeedTableProps) {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const { hasPermission } = useApp();
  const { toast } = useToast();

  const handleExplain = async (log: LogEntry) => {
    if (!log.threatType) return;
    setSelectedLog(log);
    setIsModalOpen(true);
    setIsLoadingExplanation(true);
    try {
      const result = await explainPotentialIntrusion({
        logEntry: log.message,
        intrusionClassification: log.threatType,
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Failed to get explanation:', error);
      setExplanation('Could not load explanation.');
    } finally {
      setIsLoadingExplanation(false);
    }
  };

  const handleBlockIp = (ip: string, id: string) => {
    setLogs((currentLogs) =>
      currentLogs.map((log) =>
        log.id === id ? { ...log, status: 'Blocked' } : log
      )
    );
    toast({
      title: 'IP Blocked',
      description: `IP address ${ip} has been added to the blocklist.`,
    });
  };
  
  const handleRowClick = (log: LogEntry) => {
    if (onRowClick && log.status !== 'Normal') {
      onRowClick(log);
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Live Log Feed</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Status</TableHead>
                <TableHead>Log Entry</TableHead>
                <TableHead className="hidden md:table-cell">IP Address</TableHead>
                <TableHead className="hidden lg:table-cell">Timestamp</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Threat Type
                </TableHead>
                <TableHead className="text-right w-[50px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => (
                <TableRow 
                  key={log.id} 
                  onClick={() => handleRowClick(log)}
                  className={cn(log.status !== 'Normal' && 'cursor-pointer')}
                >
                  <TableCell>
                    <span className="sr-only">{log.status}</span>
                    {statusIcons[log.status]}
                  </TableCell>
                  <TableCell>
                    <div className="font-code max-w-[150px] truncate sm:max-w-sm">
                      {log.message}
                    </div>
                    <div className="text-xs text-muted-foreground md:hidden">
                      {log.ip}
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell font-code">
                    {log.ip}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {formatDistanceToNow(new Date(log.timestamp), {
                      addSuffix: true,
                    })}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {log.threatType && (
                      <Badge
                        variant={
                          log.status === 'Threat' ? 'destructive' : 'secondary'
                        }
                      >
                        {log.threatType}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {log.status === 'Threat' && hasPermission('Analyst') && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleExplain(log)}>
                            <Bot className="mr-2 h-4 w-4" />
                            Explain with AI
                          </DropdownMenuItem>
                          {hasPermission('Admin') && (
                            <DropdownMenuItem
                              onClick={() => handleBlockIp(log.ip, log.id)}
                            >
                              <Ban className="mr-2 h-4 w-4" />
                              Block IP
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline">
              <Bot className="h-5 w-5 text-accent" />
              AI Explanation
            </DialogTitle>
            <DialogDescription className="font-code pt-2">
              {selectedLog?.message}
            </DialogDescription>
          </DialogHeader>
          {isLoadingExplanation ? (
            <div className="space-y-2 py-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{explanation}</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
