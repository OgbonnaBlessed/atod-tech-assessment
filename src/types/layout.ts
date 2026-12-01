import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface DashboardShellProps {
  children: ReactNode;
}

export interface SidebarContentProps {
  /** Called after a link is followed, so the mobile drawer can close itself. */
  onNavigate?: () => void;
}
