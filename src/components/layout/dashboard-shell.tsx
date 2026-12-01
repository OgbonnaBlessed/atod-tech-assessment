import { AuroraBackground } from "@/components/layout/aurora-background";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SidebarContent } from "@/components/layout/sidebar-content";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { glass } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type { DashboardShellProps } from "@/types/layout";

/**
 * Page chrome: a floating glass sidebar from `lg` upwards, and a floating glass
 * top bar with a hamburger menu below it. Phones and portrait tablets get the
 * drawer; landscape tablets and desktops get the sidebar.
 */
export function DashboardShell({ children }: DashboardShellProps) {
  return (
    // `isolate` keeps the aurora's negative z-index inside this wrapper so it
    // paints above the page background but below everything else.
    <div className="relative isolate min-h-dvh">
      <AuroraBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <aside
        className={cn(
          glass,
          "fixed inset-y-3 left-3 z-30 hidden w-64 overflow-hidden rounded-2xl lg:block",
        )}
      >
        <SidebarContent />
      </aside>

      <div className="lg:pl-72">
        <header
          className={cn(
            glass,
            "sticky top-3 z-20 mx-3 mt-3 flex h-14 items-center gap-2 rounded-2xl px-2.5 sm:mx-4 sm:px-3 lg:mx-6",
          )}
        >
          <MobileNav />
          <span className="text-base font-semibold tracking-tight lg:hidden">
            Posts Dashboard
          </span>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl px-4 pt-8 pb-12 outline-none sm:px-6 lg:px-8 lg:pt-10"
        >
          {children}
        </main>
      </div>
    </div>
  );
}