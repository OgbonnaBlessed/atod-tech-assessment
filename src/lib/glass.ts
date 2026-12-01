/**
 * Shared glassmorphism recipes. Plain Tailwind class strings (not custom CSS)
 * so `cn()` / tailwind-merge can still override them per component.
 */

/** Everyday frosted surface: cards, tables, sidebar, header. */
export const glass =
  "border border-white/60 bg-white/55 backdrop-blur-xl backdrop-saturate-150 " +
  "shadow-[0_8px_32px_-12px_rgb(76_58_160/0.28),inset_0_1px_0_0_rgb(255_255_255/0.7)] " +
  "dark:border-white/10 dark:bg-white/[0.05] " +
  "dark:shadow-[0_8px_32px_-12px_rgb(0_0_0/0.6),inset_0_1px_0_0_rgb(255_255_255/0.08)]";

/** More opaque variant for floating layers: dialogs, menus, drawers. */
export const glassStrong =
  "border border-white/70 bg-white/75 backdrop-blur-2xl backdrop-saturate-150 " +
  "shadow-[0_24px_64px_-16px_rgb(76_58_160/0.4),inset_0_1px_0_0_rgb(255_255_255/0.8)] " +
  "dark:border-white/10 dark:bg-zinc-900/70 " +
  "dark:shadow-[0_24px_64px_-16px_rgb(0_0_0/0.8),inset_0_1px_0_0_rgb(255_255_255/0.1)]";

/** Frosted form control. */
export const glassInput =
  "border-white/60 bg-white/50 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]";

/** Primary call-to-action: a glowing violet-to-sky gradient. */
export const gradientButton =
  "border-0 bg-linear-to-r from-violet-600 to-sky-600 text-white shadow-lg shadow-violet-500/30 " +
  "hover:from-violet-600/90 hover:to-sky-600/90 hover:text-white";
