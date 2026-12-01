"use client";

import { useSyncExternalStore } from "react";
import { CheckIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { THEME_OPTIONS } from "@/config/theme";
import { glassStrong } from "@/lib/glass";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

/** False on the server and during hydration, true afterwards. */
function useIsMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl"
            aria-label="Change theme"
          >
            {/* Both icons are always rendered and swapped with CSS, which
                avoids a hydration mismatch because the server can't know the
                active theme. */}
            <SunIcon className="dark:hidden" aria-hidden="true" />
            <MoonIcon className="hidden dark:block" aria-hidden="true" />
          </Button>
        }
      />
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn(glassStrong, "min-w-40 rounded-xl p-1.5")}
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => setTheme(value)}
            className="gap-2.5 rounded-lg py-2"
          >
            <Icon aria-hidden="true" />
            {label}
            {mounted && theme === value && (
              <CheckIcon className="ml-auto" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
