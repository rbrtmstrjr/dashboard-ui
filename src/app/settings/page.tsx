"use client";

import { useState } from "react";
import { User, Palette, Bell, Shield, CreditCard } from "lucide-react";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/hooks/use-theme";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
  });

  return (
    <DashboardLayout>
      <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: "Settings" }]} className="mb-6" />

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Settings
          </h1>
          <p className="text-[var(--text-secondary)] mt-2">
            Manage your account settings and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Account Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-[var(--label-text)]">
                      First Name
                    </label>
                    <Input defaultValue="John" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[var(--label-text)]">
                      Last Name
                    </label>
                    <Input defaultValue="Doe" className="mt-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[var(--label-text)]">
                    Email
                  </label>
                  <Input
                    type="email"
                    defaultValue="john.doe@example.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[var(--label-text)]">
                    Phone
                  </label>
                  <Input
                    type="tel"
                    defaultValue="+1 (555) 123-4567"
                    className="mt-1"
                  />
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            {/* Theme Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      Dark Mode
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Switch between light and dark themes
                    </p>
                  </div>
                  <Switch
                    checked={theme === "dark"}
                    onCheckedChange={toggleTheme}
                    aria-label="Toggle dark mode"
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      System Theme
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Automatically match system preference
                    </p>
                  </div>
                  <Switch aria-label="Use system theme" />
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      Email Notifications
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, email: checked }))
                    }
                    aria-label="Toggle email notifications"
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      Push Notifications
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Receive push notifications in browser
                    </p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, push: checked }))
                    }
                    aria-label="Toggle push notifications"
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      SMS Notifications
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Receive notifications via SMS
                    </p>
                  </div>
                  <Switch
                    checked={notifications.sms}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, sms: checked }))
                    }
                    aria-label="Toggle SMS notifications"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <a href="/profile">
                    <User className="h-4 w-4 mr-2" />
                    View Profile
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <a href="/security">
                    <Shield className="h-4 w-4 mr-2" />
                    Security Settings
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  asChild
                >
                  <a href="/billing">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Billing & Plans
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Account Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-[var(--btn-primary-bg)] flex items-center justify-center">
                    <span className="text-lg font-semibold text-[var(--btn-primary-text)]">
                      JD
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      John Doe
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Administrator
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Member since:
                    </span>
                    <span className="text-[var(--text-primary)]">Jan 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Last login:
                    </span>
                    <span className="text-[var(--text-primary)]">
                      2 hours ago
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Status:
                    </span>
                    <span className="text-[var(--status-success-text)] bg-[var(--status-success-bg)] px-2 py-1 rounded-full text-xs">
                      Active
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
