"use client";

import { useId } from "react";
import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { glassInput } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type { PostsSearchProps } from "@/types/post-components";

export function PostsSearch({ value, onChange }: PostsSearchProps) {
  const inputId = useId();

  return (
    <div className="relative w-full sm:max-w-sm">
      <Label htmlFor={inputId} className="sr-only">
        Search posts by title
      </Label>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title…"
        autoComplete="off"
        className={cn("h-11 rounded-xl pl-10 shadow-sm", glassInput)}
      />
    </div>
  );
}
