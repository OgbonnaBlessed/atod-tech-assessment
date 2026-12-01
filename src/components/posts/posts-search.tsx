"use client";

import { useId } from "react";
import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PostsSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function PostsSearch({ value, onChange }: PostsSearchProps) {
  const inputId = useId();

  return (
    <div className="relative w-full sm:max-w-xs">
      <Label htmlFor={inputId} className="sr-only">
        Search posts by title
      </Label>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title…"
        autoComplete="off"
        className="pl-9"
      />
    </div>
  );
}
