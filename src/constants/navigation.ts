import {
  Home,
  BarChart3,
  Users,
  Settings,
  FileText,
  ShoppingCart,
  CreditCard,
  Bell,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  User,
  LogOut,
  HelpCircle,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
    description: "Overview and analytics",
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    description: "Charts and reports",
  },
  {
    title: "Users",
    href: "/users",
    icon: Users,
    description: "User management",
  },
  {
    title: "Orders",
    href: "/orders",
    icon: ShoppingCart,
    description: "Order management",
  },
  {
    title: "Payments",
    href: "/payments",
    icon: CreditCard,
    description: "Payment processing",
  },
  {
    title: "Reports",
    href: "/reports",
    icon: FileText,
    description: "Documentation",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "System configuration",
  },
] as const;

export const TOP_NAV_ITEMS = [
  { title: "Dashboard", href: "/dashboard" },
  { title: "Analytics", href: "/analytics" },
  { title: "Users", href: "/users" },
  { title: "Settings", href: "/settings" },
] as const;

export const USER_MENU_ITEMS = [
  {
    title: "Profile",
    href: "/profile",
    icon: User,
    description: "View your profile",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Manage your preferences",
  },
  {
    title: "Help",
    href: "/help",
    icon: HelpCircle,
    description: "Get support",
  },
  {
    title: "Sign out",
    href: "/logout",
    icon: LogOut,
    description: "Sign out of your account",
  },
] as const;

export const ICONS = {
  Home,
  BarChart3,
  Users,
  Settings,
  FileText,
  ShoppingCart,
  CreditCard,
  Bell,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  User,
  LogOut,
  HelpCircle,
} as const;
