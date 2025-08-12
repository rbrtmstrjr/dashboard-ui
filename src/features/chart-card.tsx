import * as React from "react";
import { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/utils/cn";

interface ChartCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export function ChartCard({
  title,
  description,
  icon: Icon,
  children,
  className,
  actions,
}: ChartCardProps) {
  return (
    <Card className={cn("transition-all duration-200", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5 text-[var(--text-muted)]" />}
          <div>
            <CardTitle className="text-lg font-semibold text-[var(--text-primary)]">
              {title}
            </CardTitle>
            {description && (
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {description}
              </p>
            )}
          </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </CardHeader>
      <CardContent>
        <div className="w-full h-64 sm:h-80">{children}</div>
      </CardContent>
    </Card>
  );
}
