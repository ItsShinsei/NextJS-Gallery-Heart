"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { scrollReveal } from "@/lib/animations";

type RevealWrapperProps = {
  children: ReactNode;
  /** Stagger delay (ms) applied to direct children — omit to animate as one block. */
  staggerChildren?: number;
  distance?: number;
  repeat?: boolean;
  className?: string;
};

/**
 * Wraps content so it fades/rises into view the moment it scrolls into the
 * viewport. This is the single entrance animation reused across the site —
 * timeline entries, gallery items, notes — so the whole experience shares
 * one consistent "reveal" language.
 */
export default function RevealWrapper({
  children,
  staggerChildren,
  distance = 28,
  repeat = false,
  className,
}: RevealWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const targets: Element[] = staggerChildren
      ? Array.from(node.children)
      : [node];

    // Hide the exact elements being animated (not the wrapper) so there's
    // no flash-of-unstyled content before the scroll observer fires.
    targets.forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
    });

    const animation = scrollReveal(targets, {
      staggerMs: staggerChildren,
      distance,
      repeat,
    });

    return () => {
      animation.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
