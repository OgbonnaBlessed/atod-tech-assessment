import { FileTextIcon, UsersIcon } from "lucide-react";

import { glass } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type { PostsStatsProps } from "@/types/post-components";

export function PostsStats({ posts }: PostsStatsProps) {
  const totalPosts = posts?.length;
  const totalAuthors = posts
    ? new Set(posts.map((post) => post.userId)).size
    : undefined;

  const stats = [
    {
      label: "Total posts",
      value: totalPosts,
      icon: FileTextIcon,
      tone: "from-violet-500 to-fuchsia-500 shadow-violet-500/30",
    },
    {
      label: "Authors",
      value: totalAuthors,
      icon: UsersIcon,
      tone: "from-sky-500 to-cyan-400 shadow-sky-500/30",
    },
  ];

  return (
    <section
      aria-label="Summary"
      className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:max-w-xl"
    >
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <div
          key={label}
          className={cn(glass, "flex items-center gap-4 rounded-2xl p-5")}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-lg",
              tone,
            )}
          >
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-3xl font-semibold tracking-tight tabular-nums">
              {value ?? "–"}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
