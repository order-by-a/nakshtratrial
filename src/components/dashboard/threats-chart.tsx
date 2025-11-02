'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { type: 'DoS', threats: 186 },
  { type: 'Probe', threats: 305 },
  { type: 'R2L', threats: 237 },
  { type: 'U2R', threats: 73 },
  { type: 'Malware', threats: 209 },
  { type: 'SQLi', threats: 98 },
];

const chartConfig = {
  threats: {
    label: 'Threats',
    color: 'hsl(var(--accent))',
  },
};

export function ThreatsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Threats by Type</CardTitle>
        <CardDescription>Last 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-40">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="type"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 7)}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="threats" fill="var(--color-threats)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
