import { Card } from "@/components/ui/card";
import { GlobalMetricsCards } from "@/components/global-metrics-cards";
import { TVLChart } from "@/components/tvl-chart";
import { BarChart3, TrendingUp, DollarSign, Activity } from "lucide-react";

export default function Metrics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Metrics Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive analytics and insights across the creator economy
        </p>
      </div>

      <GlobalMetricsCards />

      <TVLChart />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Upcoming Unlocks</h3>
              <p className="text-sm text-muted-foreground">Next 14 days</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Value</span>
              <span className="font-mono font-semibold">$289.95m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Largest Unlock</span>
              <span className="font-mono font-semibold">$45.2m</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">DAT Inflows</h3>
              <p className="text-sm text-muted-foreground">Last 30 days</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Inflows</span>
              <span className="font-mono font-semibold text-green-500">+$3.164b</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Net Flow</span>
              <span className="font-mono font-semibold text-green-500">+$1.82b</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Fees Paid</h3>
              <p className="text-sm text-muted-foreground">Last 24 hours</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Fees</span>
              <span className="font-mono font-semibold">$96.16m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Change 24h</span>
              <span className="font-mono font-semibold text-red-500">-2.34%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Stablecoins Market Cap</h3>
              <p className="text-sm text-muted-foreground">Current</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Market Cap</span>
              <span className="font-mono font-semibold">$308.402b</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Change 24h</span>
              <span className="font-mono font-semibold text-red-500">-0.12%</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
