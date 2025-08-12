"use client";

import {
  Users,
  ShoppingCart,
  CreditCard,
  TrendingUp,
  BarChart3,
  Activity,
} from "lucide-react";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { StatsCard } from "@/features/stats-card";
import { ChartCard } from "@/features/chart-card";
import {
  TableCard,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/features/table-card";
import { Button } from "@/components/ui/button";

const recentActivity = [
  {
    id: 1,
    user: "John Doe",
    action: "Order placed",
    amount: "$299.99",
    status: "Completed",
    date: "2 hours ago",
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "Payment received",
    amount: "$149.50",
    status: "Pending",
    date: "4 hours ago",
  },
  {
    id: 3,
    user: "Mike Johnson",
    action: "Refund processed",
    amount: "$89.99",
    status: "Completed",
    date: "6 hours ago",
  },
  {
    id: 4,
    user: "Sarah Wilson",
    action: "Order shipped",
    amount: "$199.99",
    status: "In Transit",
    date: "8 hours ago",
  },
  {
    id: 5,
    user: "Tom Brown",
    action: "New user registered",
    amount: "-",
    status: "Active",
    date: "12 hours ago",
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: "Dashboard" }]} className="mb-6" />

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Dashboard
          </h1>
          <p className="text-[var(--text-secondary)] mt-2">
            Welcome back! Here&apos;s what&apos;s happening with your business
            today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Total Users"
            value="12,345"
            description="Active users this month"
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Total Orders"
            value="2,456"
            description="Orders this month"
            icon={ShoppingCart}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Revenue"
            value="$45,678"
            description="Total revenue this month"
            icon={CreditCard}
            trend={{ value: 15, isPositive: true }}
          />
          <StatsCard
            title="Growth"
            value="23.5%"
            description="Month over month growth"
            icon={TrendingUp}
            trend={{ value: 5, isPositive: false }}
          />
        </div>

        {/* Charts and Tables Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8">
          {/* Chart Card */}
          <ChartCard
            title="Revenue Overview"
            description="Monthly revenue performance"
            icon={BarChart3}
            actions={
              <Button variant="outline" size="sm">
                View Details
              </Button>
            }
          >
            <div className="flex items-center justify-center h-full bg-[var(--card-bg)] rounded-lg border border-[var(--card-border)]">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-[var(--text-muted)] mx-auto mb-4" />
                <p className="text-[var(--text-secondary)] text-sm">
                  Chart component would go here
                </p>
                <p className="text-[var(--text-muted)] text-xs mt-2">
                  Using Recharts or Chart.js for data visualization
                </p>
              </div>
            </div>
          </ChartCard>

          {/* Recent Activity Table */}
          <TableCard
            title="Recent Activity"
            description="Latest user actions and transactions"
            icon={Activity}
            actions={
              <Button variant="outline" size="sm">
                View All
              </Button>
            }
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">
                      {activity.user}
                    </TableCell>
                    <TableCell>{activity.action}</TableCell>
                    <TableCell>{activity.amount}</TableCell>
                    <TableCell>
                      <span
                        className={`
                        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${
                          activity.status === "Completed"
                            ? "bg-[var(--status-success-bg)] text-[var(--status-success-text)]"
                            : ""
                        }
                        ${
                          activity.status === "Pending"
                            ? "bg-[var(--status-warning-bg)] text-[var(--status-warning-text)]"
                            : ""
                        }
                        ${
                          activity.status === "In Transit"
                            ? "bg-[var(--status-info-bg)] text-[var(--status-info-text)]"
                            : ""
                        }
                        ${
                          activity.status === "Active"
                            ? "bg-[var(--status-success-bg)] text-[var(--status-success-text)]"
                            : ""
                        }
                      `}
                      >
                        {activity.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-[var(--text-muted)]">
                      {activity.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableCard>
        </div>

        {/* Additional Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ChartCard
            title="User Growth"
            description="New user registrations over time"
            icon={Users}
          >
            <div className="flex items-center justify-center h-full bg-[var(--card-bg)] rounded-lg border border-[var(--card-border)]">
              <div className="text-center">
                <Users className="h-12 w-12 text-[var(--text-muted)] mx-auto mb-4" />
                <p className="text-[var(--text-secondary)] text-sm">
                  User growth chart
                </p>
              </div>
            </div>
          </ChartCard>

          <ChartCard
            title="Order Status"
            description="Distribution of order statuses"
            icon={ShoppingCart}
          >
            <div className="flex items-center justify-center h-full bg-[var(--card-bg)] rounded-lg border border-[var(--card-border)]">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-[var(--text-muted)] mx-auto mb-4" />
                <p className="text-[var(--text-secondary)] text-sm">
                  Order status chart
                </p>
              </div>
            </div>
          </ChartCard>

          <ChartCard
            title="Payment Methods"
            description="Payment method distribution"
            icon={CreditCard}
          >
            <div className="flex items-center justify-center h-full bg-[var(--card-bg)] rounded-lg border border-[var(--card-border)]">
              <div className="text-center">
                <CreditCard className="h-12 w-12 text-[var(--text-muted)] mx-auto mb-4" />
                <p className="text-[var(--text-secondary)] text-sm">
                  Payment methods chart
                </p>
              </div>
            </div>
          </ChartCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
