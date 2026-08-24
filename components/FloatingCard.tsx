"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { floatLoop } from "@/lib/animations";

type FloatingCardProps = {
  children: ReactNode;
  className?: string;
  /** Vertical drift in pixels. */
  amplitude?: number;
  /** Base loop duration in ms; slightly randomized per instance. */
  duration?: number;
};

/**
 * Idle floating loop for photos/cards — the thing that makes the page feel
 * quietly alive even when the visitor isn't scrolling. Duration and delay
 * are jittered per instance so a grid of these doesn't bob in lockstep,
 * which reads as mechanical instead of dreamy.
 */
export default function FloatingCard({
  children,
  className,
  amplitude = 8,
  duration = 4200,
}: FloatingCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const jitteredDuration = duration + Math.random() * 1200;
    const jitteredDelay = Math.random() * 800;

    const animation = floatLoop(node, {
      amplitude,
      duration: jitteredDuration,
      delay: jitteredDelay,
    });

    return () => {
      animation.revert();
    };
  }, [amplitude, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
