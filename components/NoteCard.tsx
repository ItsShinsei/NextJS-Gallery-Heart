"use client";

import { useEffect, useRef, useState } from "react";
import { fadeUpReveal } from "@/lib/animations";

export default function NoteCard({
  title,
  date,
  body,
}: {
  title: string;
  date: string;
  body: string;
}) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (open && bodyRef.current) {
      fadeUpReveal(bodyRef.current, { distance: 12 });
    }
  }, [open]);

  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="w-full rounded-2xl border px-6 py-6 text-left transition-colors"
      style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs" style={{ color: "var(--accent-gold)" }}>
            {new Date(date).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h3
            className="mt-1 font-display text-xl"
            style={{ color: "var(--ink)" }}
          >
            {title}
          </h3>
        </div>
        <span
          className="text-lg transition-transform"
          style={{
            color: "var(--accent-rose)",
            transform: open ? "rotate(45deg)" : "none",
          }}
        >
          ✦
        </span>
      </div>

      {open && (
        <p
          ref={bodyRef}
          className="mt-4 text-sm leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
        >
          {body}
        </p>
      )}
    </button>
  );
}
