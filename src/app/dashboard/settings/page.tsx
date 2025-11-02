"use client";

import { useApp } from "@/components/providers/app-provider";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { users } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { automaticallyRetrainModel } from "@/ai/flows/automatically-retrain-model";
import { useState } from "react";
import { Loader2 } from "lucide-react";


export default function SettingsPage() {
    const { hasPermission } = useApp();
    const { toast } = useToast();
    const [isRetraining, setIsRetraining] = useState(false);

    const handleRetrain = async () => {
        setIsRetraining(true);
        toast({
            title: "Model Retraining Started",
            description: "The AI model is being retrained with the latest logs.",
        });
        try {
            const result = await automaticallyRetrainModel({ newLogData: "..." });
            toast({
                title: "Model Retraining Complete",
                description: `Status: ${result.retrainingStatus}. New Accuracy: ${result.modelAccuracy || 'N/A'}.`,
            });
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Retraining Failed",
                description: "An error occurred during model retraining.",
            });
        } finally {
            setIsRetraining(false);
        }
    };


    if (!hasPermission('Admin')) {
        return (
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">Settings</h1>
                <p className="mt-4 text-muted-foreground">You do not have permission to view this page.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Settings</h1>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Notification Channels</CardTitle>
                    <CardDescription>Configure how you receive threat alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between space-x-4 rounded-md border p-4">
                        <Label htmlFor="email-alerts" className="flex flex-col space-y-1">
                            <span>Email Alerts (SMTP)</span>
                            <span className="font-normal leading-snug text-muted-foreground">
                                Receive alerts at admin@sentinel.com
                            </span>
                        </Label>
                        <Switch id="email-alerts" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between space-x-4 rounded-md border p-4">
                        <Label htmlFor="telegram-alerts" className="flex flex-col space-y-1">
                            <span>Telegram Bot Alerts</span>
                            <span className="font-normal leading-snug text-muted-foreground">
                                Receive alerts via the Nakshatra Sentinel bot.
                            </span>
                        </Label>
                        <Switch id="telegram-alerts" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">User Management</CardTitle>
                    <CardDescription>Manage user roles and permissions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className="w-[150px]">Role</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(user => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Select defaultValue={user.role}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select role" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Admin">Admin</SelectItem>
                                                <SelectItem value="Analyst">Analyst</SelectItem>
                                                <SelectItem value="Viewer">Viewer</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">AI Model Management</CardTitle>
                    <CardDescription>Manage and retrain the intrusion detection model.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Trigger a retraining cycle to update the model with the most recent system logs. This can improve detection accuracy for new and emerging threats.
                    </p>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleRetrain} disabled={isRetraining}>
                        {isRetraining && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Retrain Model
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
