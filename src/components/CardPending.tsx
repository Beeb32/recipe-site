"use client";

import { useLinkStatus } from "next/link";

/** Shows on a clicked card that its page is on the way. Must be placed inside a <Link>. */
export function CardPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span role="status" className="absolute inset-0 flex items-center justify-center bg-background/60">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
    </span>
  );
}
