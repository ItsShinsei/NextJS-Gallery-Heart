"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { breathingPulse, twinkleFloat, apertureBloom } from "@/lib/animations";

const PARTICLE_COUNT = 24;

type Particle = { left: number; top: number; size: number };

function generateParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 2 + Math.random() * 3,
  }));
}

export default function Door() {
  const router = useRouter();
  const heartRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);

  // Particle positions are randomized client-side, after mount — generating
  // them during render would differ between server and client and cause a
  // hydration mismatch, so we render empty first and populate here.
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: see comment above
    setParticles(generateParticles());
  }, []);

  // Breathing heart — independent of particles, starts immediately.
  useEffect(() => {
    if (!heartRef.current) return;
    const pulse = breathingPulse(heartRef.current, { duration: 3400, scale: 1.08 });
    return () => {
      pulse.revert();
    };
  }, []);

  // Twinkling particle field — runs once particles have rendered into the DOM.
  useEffect(() => {
    if (particles.length === 0) return;
    const particleEls =
      particlesRef.current?.querySelectorAll<HTMLElement>(".particle") ?? [];
    const twinkles = Array.from(particleEls).map((el, i) =>
      twinkleFloat(el, {
        amplitude: 20 + Math.random() * 30,
        duration: 4500 + Math.random() * 3000,
        delay: (i / particleEls.length) * 3000,
      })
    );
    return () => {
      twinkles.forEach((t) => t.revert());
    };
  }, [particles]);

  function handleOpen() {
    if (opening || !heartRef.current) return;
    setOpening(true);

    // This click is the user gesture browsers require for audio autoplay —
    // dispatch it now, synchronously, so the music player can start.
    window.dispatchEvent(new Event("archive:play-music"));

    // Fade the "tap to open" label immediately so the bloom reads clean.
    if (contentRef.current) {
      contentRef.current.style.transition = "opacity 400ms ease";
      contentRef.current.style.opacity = "0";
    }

    apertureBloom(heartRef.current, () => {
      router.push("/timeline");
    });
  }

  return (
    <main
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Ambient particle field */}
      <div ref={particlesRef} className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: "var(--accent-gold)",
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* Radial glow behind the heart */}
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(227,165,160,0.18) 0%, rgba(21,15,27,0) 70%)",
        }}
      />

      <button
        onClick={handleOpen}
        aria-label="Tap to open"
        disabled={opening}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <svg
          ref={heartRef}
          width="72"
          height="64"
          viewBox="0 0 72 64"
          className="glow"
          style={{ transformOrigin: "center" }}
        >
          <defs>
            <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-rose)" />
              <stop offset="100%" stopColor="var(--accent-gold)" />
            </linearGradient>
          </defs>
          <path
            d="M36 60C36 60 4 40 4 18.5C4 8.5 12 2 21 2C28 2 33 6.5 36 12C39 6.5 44 2 51 2C60 2 68 8.5 68 18.5C68 40 36 60 36 60Z"
            fill="url(#heartGradient)"
          />
        </svg>

        <div ref={contentRef} className="flex flex-col items-center gap-2">
          <p
            className="font-display text-2xl italic"
            style={{ color: "var(--ink)" }}
          >
            Hi Pincess, this is for you.
          </p>
          <p
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--muted)" }}
          >
            tap anywhere to open
          </p>
        </div>
      </button>
    </main>
  );
}
