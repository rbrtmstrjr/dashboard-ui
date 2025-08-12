import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-text)]">
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-[var(--btn-primary-bg)]" />
            <span className="text-sm font-medium">Admin Dashboard</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link
              href="/privacy"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/help"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              Help & Support
            </Link>
          </div>

          <div className="text-xs text-[var(--text-muted)]">
            © 2024 Admin Dashboard. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
