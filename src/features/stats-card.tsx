import * as React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/utils/cn";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn("transition-all duration-200", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-[var(--text-secondary)]">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-[var(--text-muted)]" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-[var(--text-primary)]">
          {value}
        </div>
        {description && (
          <p className="text-xs text-[var(--text-muted)] mt-1">{description}</p>
        )}
        {trend && (
          <div className="flex items-center gap-1 mt-2">
            {trend.isPositive ? (
              <TrendingUp className="h-3 w-3 text-[var(--color-lime-500)]" />
            ) : (
              <TrendingDown className="h-3 w-3 text-[var(--color-error-500)]" />
            )}
            <span
              className={cn(
                "text-xs font-medium",
                trend.isPositive
                  ? "text-[var(--color-lime-600)]"
                  : "text-[var(--color-error-600)]"
              )}
            >
              {trend.isPositive ? "+" : ""}
              {trend.value}%
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              from last month
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
