'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { dashboardIssuesData, dashboardTrendsData } from '@/lib/data';

const trendsChartConfig = {
  Stress: {
    label: 'Stress',
    color: 'hsl(var(--chart-1))',
  },
  Anxiety: {
    label: 'Anxiety',
    color: 'hsl(var(--chart-2))',
  },
  Depression: {
    label: 'Depression',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

const issuesChartConfig = {
    students: {
        label: "Students",
    },
    'Academic Stress': { color: 'hsl(var(--chart-1))' },
    'Anxiety': { color: 'hsl(var(--chart-2))' },
    'Sleep Problems': { color: 'hsl(var(--chart-3))' },
    'Social Isolation': { color: 'hsl(var(--chart-4))' },
    'Depression': { color: 'hsl(var(--chart-5))' },
} satisfies ChartConfig;

export function TrendsChart() {
  return (
    <ChartContainer config={trendsChartConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={dashboardTrendsData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
         <ChartLegend content={<ChartLegendContent />} />
        <Line dataKey="Stress" type="monotone" stroke="var(--color-Stress)" strokeWidth={2} dot={true} />
        <Line dataKey="Anxiety" type="monotone" stroke="var(--color-Anxiety)" strokeWidth={2} dot={true} />
        <Line dataKey="Depression" type="monotone" stroke="var(--color-Depression)" strokeWidth={2} dot={true} />
      </LineChart>
    </ChartContainer>
  );
}


export function IssuesChart() {
    return (
      <ChartContainer config={issuesChartConfig} className="min-h-[200px] w-full aspect-auto h-[350px]">
        <BarChart accessibilityLayer data={dashboardIssuesData} layout="vertical" margin={{ right: 20 }}>
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="issue"
            type="category"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            className="capitalize -translate-y-2"
            width={110}
          />
          <XAxis dataKey="students" type="number" hide />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" hideLabel />}
          />
          <Bar dataKey="students" layout="vertical" radius={5}>
            {dashboardIssuesData.map((entry) => (
                <Bar key={entry.issue} dataKey="students" fill={`var(--color-${entry.issue.replace(/ /g, '')})`} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    );
  }
