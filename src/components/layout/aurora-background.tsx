/**
 * The colour behind the glass. Glassmorphism only reads as glass when there is
 * something vivid underneath to blur, so three soft blobs drift slowly behind
 * the whole app. Motion is switched off for people who prefer reduced motion.
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 -left-32 size-136 rounded-full bg-violet-400/50 blur-3xl motion-safe:animate-aurora dark:bg-violet-600/35" />
      <div className="absolute top-1/3 -right-40 size-152 rounded-full bg-sky-300/50 blur-3xl [animation-delay:-8s] motion-safe:animate-aurora dark:bg-blue-600/30" />
      <div className="absolute -bottom-48 left-1/4 size-144 rounded-full bg-fuchsia-300/45 blur-3xl [animation-delay:-15s] motion-safe:animate-aurora dark:bg-fuchsia-700/25" />
    </div>
  );
}
