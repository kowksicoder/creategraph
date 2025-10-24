import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import type { GlobalMetric } from "@shared/schema";

export function GlobalMetricsCards() {
  const { toast } = useToast();
  const { data: metrics, isLoading, isSuccess, isError } = useQuery<GlobalMetric[]>({
    queryKey: ["/api/global-metrics"],
  });

  useEffect(() => {
    if (isSuccess && metrics) {
      toast({
        title: "Metrics Loaded",
        description: "Global metrics have been successfully updated.",
      });
    }
    if (isError) {
      toast({
        title: "Error Loading Metrics",
        description: "Failed to load global metrics. Please try again.",
        variant: "destructive",
      });
    }
  }, [isSuccess, isError, toast]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-4 w-20 mb-2" />
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-3 w-16" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics?.map((metric) => (
        <Card
          key={metric.id}
          className="p-4 hover-elevate transition-colors"
          data-testid={`card-metric-${metric.category}`}
        >
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
              {metric.label}
            </p>
            <p className="text-2xl lg:text-3xl font-bold font-mono" data-testid={`text-metric-value-${metric.category}`}>
              {metric.value}
            </p>
            <div className="flex items-center gap-1.5">
              {metric.change24h >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-red-500" />
              )}
              <span
                className={`text-xs font-medium font-mono ${
                  metric.change24h >= 0 ? "text-green-500" : "text-red-500"
                }`}
                data-testid={`text-metric-change-${metric.category}`}
              >
                {metric.change24h >= 0 ? "+" : ""}
                {metric.change24h.toFixed(2)}% 24h
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}