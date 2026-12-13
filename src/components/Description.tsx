"use client";

import { useEffect, useRef, useState } from "react";

/** A recipe's introduction, shortened to two lines with a button for the rest. The full text stays in the page. */
export function Description({ text, more, less }: { text: string; more: string; less: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    // Reports once right away and again whenever the width (and so the wrapping) changes.
    const observer = new ResizeObserver(() => setClipped(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open, text]);

  return (
    <div>
      <p ref={ref} className={`max-w-[66ch] opacity-70 leading-relaxed ${open ? "" : "line-clamp-2"}`}>
        {text}
      </p>
      {clipped && (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="text-sm font-medium text-accent hover:underline">
          {open ? less : more}
        </button>
      )}
    </div>
  );
}
