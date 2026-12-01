"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { SidebarContent } from "@/components/layout/sidebar-content";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { glassStrong } from "@/lib/glass";
import { cn } from "@/lib/utils";

/** Hamburger button + slide-out glass drawer, shown below the `lg` breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl lg:hidden"
            aria-label="Open navigation menu"
          >
            <MenuIcon aria-hidden="true" />
          </Button>
        }
      />
      <SheetContent className={cn(glassStrong, "p-0")}>
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        <SheetDescription className="sr-only">
          Browse the sections of the dashboard.
        </SheetDescription>
        <SidebarContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
