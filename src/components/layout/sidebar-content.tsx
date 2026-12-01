"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import type { SidebarContentProps } from "@/types/layout";

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-foreground/10 px-5">
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-sky-500 text-white shadow-lg shadow-violet-500/30"
        >
          <LayoutDashboard className="size-4.5" />
        </span>
        <span className="text-base font-semibold tracking-tight">
          Posts Dashboard
        </span>
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors outline-none",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-white/70 text-foreground shadow-sm ring-1 ring-white/70 dark:bg-white/10 dark:ring-white/10"
                      : "text-muted-foreground hover:bg-white/40 hover:text-foreground dark:hover:bg-white/5",
                  )}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 bottom-2 left-0 w-1 rounded-full bg-linear-to-b from-violet-500 to-sky-500"
                    />
                  )}
                  <Icon
                    className={cn(
                      "size-4",
                      isActive && "text-violet-600 dark:text-violet-300",
                    )}
                    aria-hidden="true"
                  />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 p-3">
        <p className="rounded-xl bg-foreground/5 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
          Data comes from JSONPlaceholder, so new posts are not saved
          permanently.
        </p>
      </div>
    </div>
  );
}
