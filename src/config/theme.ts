import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

import type { ThemeOption } from "@/types/theme";

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
];