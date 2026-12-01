import type { LucideIcon } from "lucide-react";

export type ThemeValue = "light" | "dark" | "system";

export interface ThemeOption {
  value: ThemeValue;
  label: string;
  icon: LucideIcon;
}
