import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState, useEffect } from "react";
import type { TimePeriod } from "@shared/schema";

const timePeriods: TimePeriod[] = ["24h", "7d", "30d", "90d", "1y", "All"];

// Mock data for TVL chart
const generateChartData = (period: TimePeriod) => {
  const dataPoints = period === "24h" ? 24 : period === "7d" ? 7 : period === "30d" ? 30 : period === "90d" ? 90 : period === "1y" ? 12 : 24;
  const baseValue = 152_829_000_000;

  return Array.from({ length: dataPoints }, (_, i) => ({
    date: period === "1y" ? `Month ${i + 1}` : `Day ${i + 1}`,
    tvl: baseValue + Math.random() * 20_000_000_000 - 10_000_000_000,
  }));
};

export function TVLChart() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("7d");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = generateChartData(selectedPeriod);

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-[300px] w-full" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Total Value Locked</h3>
            <p className="text-sm text-muted-foreground">Across all creator platforms</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {timePeriods.map((period) => (
              <Badge
                key={period}
                variant={selectedPeriod === period ? "default" : "secondary"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => setSelectedPeriod(period)}
                data-testid={`filter-period-${period}`}
              >
                {period}
              </Badge>
            ))}
          </div>
        </div>

        <div className="aspect-[16/9] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="tvlGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => `$${(value / 1e9).toFixed(0)}B`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number) => [`$${(value / 1e9).toFixed(2)}B`, 'TVL']}
              />
              <Area
                type="monotone"
                dataKey="tvl"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#tvlGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}