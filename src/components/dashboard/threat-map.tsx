'use client';

import { logData } from '@/lib/data';
import type { LogEntry } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';
import Image from 'next/image';

const threatLogs = logData.filter(
  (log) => log.status === 'Threat' || log.status === 'Blocked'
);

// Function to convert lat/lon to SVG x/y coordinates
const project = (lat: number, lon: number, width: number, height: number) => {
  const x = (lon + 180) * (width / 360);
  const latRad = (lat * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const y = height / 2 - (width * mercN) / (2 * Math.PI);
  return { x, y };
};

type ThreatMapProps = {
  highlightedLog: LogEntry | null;
};

export function ThreatMap({ highlightedLog }: ThreatMapProps) {
  const width = 800;
  const height = 400;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Globe className="h-5 w-5 text-accent" />
          Threat World Map
        </CardTitle>
        <CardDescription>
          Geographic distribution of detected threats. Click a log below to highlight.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div className="relative w-full h-auto aspect-[2/1] rounded-md border overflow-hidden">
          <Image
            src="https://picsum.photos/seed/map/800/400"
            alt="World Map"
            width={800}
            height={400}
            data-ai-hint="world map dark"
            className="w-full h-full object-cover brightness-50"
          />
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="absolute inset-0 w-full h-full"
          >
            {threatLogs.map((log) => {
              const { x, y } = project(log.geo.lat, log.geo.lon, width, height);
              const isHighlighted = highlightedLog?.id === log.id;
              return (
                <g key={log.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isHighlighted ? 10 : 4}
                    className={cn(
                      'fill-destructive/50 stroke-destructive transition-all duration-300',
                      isHighlighted && 'fill-destructive/80'
                    )}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={isHighlighted ? 6 : 2}
                    className="fill-destructive"
                  />
                  {isHighlighted && (
                    <circle
                      cx={x}
                      cy={y}
                      r="10"
                      className="fill-destructive/50 stroke-destructive/80 stroke-2"
                    >
                      <animate
                        attributeName="r"
                        from="6"
                        to="20"
                        dur="1.5s"
                        begin="0s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="1"
                        to="0"
                        dur="1.5s"
                        begin="0s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
