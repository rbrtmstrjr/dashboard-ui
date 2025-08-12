"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SIDEBAR_ITEMS } from "@/constants/navigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[var(--overlay-bg)] backdrop-blur-[var(--backdrop-blur)] lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-16 z-30 h-[calc(100vh-4rem)] w-64 border-r border-[var(--sidebar-border)] bg-[var(--sidebar-bg)] transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        data-sidebar
      >
        <div className="flex h-full flex-col overflow-hidden">
          {/* Sidebar Header */}
          <div className="flex h-16 items-center justify-between border-b border-[var(--sidebar-border)] px-6 flex-shrink-0">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-[var(--btn-primary-bg)] p-1.5">
                <div className="h-full w-full rounded bg-[var(--btn-primary-text)]" />
              </div>
              <span className="font-bold">Dashboard</span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </Button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <nav className="p-4 w-full">
              <ul className="space-y-2 w-full">
                {SIDEBAR_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`
                          group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-[var(--sidebar-hover)] w-full min-w-0
                          ${
                            isActive
                              ? "bg-[var(--sidebar-active)] text-[var(--sidebar-active-text)]"
                              : "text-[var(--sidebar-text)] hover:text-[var(--sidebar-text)]"
                          }
                        `}
                        onClick={() => {
                          // Close sidebar on mobile after navigation
                          if (window.innerWidth < 1024) {
                            onClose();
                          }
                        }}
                      >
                        <Icon
                          className={`h-5 w-5 transition-colors ${
                            isActive
                              ? "text-[var(--sidebar-active-text)]"
                              : "text-[var(--sidebar-text)] group-hover:text-[var(--sidebar-text)]"
                          }`}
                        />
                        <span className="flex-1 truncate">{item.title}</span>
                        {isActive && (
                          <motion.div
                            className="h-2 w-2 rounded-full bg-[var(--sidebar-active-text)]"
                            layoutId="activeIndicator"
                            initial={false}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                          />
                        )}
                      </Link>

                      {/* Active item description */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 px-3 text-xs text-[var(--text-muted)]"
                        >
                          {item.description}
                        </motion.div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Separator className="mx-4" />

            {/* Sidebar Footer */}
            <div className="p-4 w-full">
              <div className="rounded-lg bg-[var(--card-bg)] p-3 border border-[var(--card-border)] w-full">
                <div className="flex items-center gap-3 w-full min-w-0">
                  <div className="h-10 w-10 rounded-full bg-[var(--btn-primary-bg)] flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-[var(--btn-primary-text)]">
                      ?
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      Need help?
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">
                      Check our documentation
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full"
                  asChild
                >
                  <Link href="/help">Get Help</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
