/**
 * Shared anime.js (v4) presets.
 *
 * These encode the site's animation language — soft/dreamy entrances,
 * cinematic scroll reveals, gentle idle floating — in one place so every
 * component reaches for the same feel instead of reinventing it.
 *
 * v4 note: anime.js v4 uses named exports (`animate`, `stagger`, `onScroll`)
 * instead of the v3 default `anime` object, and `ease` instead of `easing`.
 */
import { animate, stagger, onScroll, type AnimationParams } from "animejs";

/** Fade + rise entrance, used for cards, headings, and single elements. */
export function fadeUpReveal(
  target: string | Element | Element[] | NodeListOf<Element>,
  opts: { delay?: number; distance?: number } = {}
) {
  return animate(target, {
    opacity: [0, 1],
    translateY: [opts.distance ?? 24, 0],
    scale: [0.97, 1],
    duration: 900,
    delay: opts.delay ?? 0,
    ease: "outQuart",
  });
}

/** Staggered version of fadeUpReveal — for grids/lists of memory cards. */
export function staggerFadeUp(
  target: string | Element[] | NodeListOf<Element>,
  opts: { staggerMs?: number; distance?: number } = {}
) {
  return animate(target, {
    opacity: [0, 1],
    translateY: [opts.distance ?? 24, 0],
    scale: [0.97, 1],
    duration: 900,
    delay: stagger(opts.staggerMs ?? 90),
    ease: "outQuart",
  });
}

/**
 * Same as fadeUpReveal, but only plays once the element scrolls into view.
 * By default it plays once and stays; pass `repeat: true` to have it
 * replay each time the element re-enters the viewport.
 */
export function scrollReveal(
  target: string | Element | Element[] | NodeListOf<Element>,
  opts: { staggerMs?: number; distance?: number; repeat?: boolean } = {}
) {
  return animate(target, {
    opacity: [0, 1],
    translateY: [opts.distance ?? 32, 0],
    scale: [0.96, 1],
    duration: 1000,
    delay: opts.staggerMs ? stagger(opts.staggerMs) : 0,
    ease: "outQuart",
    autoplay: onScroll({
      enter: "bottom-=10% top",
      repeat: opts.repeat ?? false,
    }),
  });
}

/** Gentle infinite floating loop — makes photos/cards feel quietly alive. */
export function floatLoop(
  target: string | Element | Element[] | NodeListOf<Element>,
  opts: { amplitude?: number; duration?: number; delay?: number } = {}
) {
  return animate(target, {
    translateY: [0, -(opts.amplitude ?? 8), 0],
    duration: opts.duration ?? 4200,
    delay: opts.delay ?? 0,
    loop: true,
    ease: "inOutSine",
  });
}

/** Slow parallax drift for background layers, tied to scroll position. */
export function parallaxLayer(
  target: string | Element | Element[] | NodeListOf<Element>,
  opts: { distance?: number } = {}
) {
  return animate(target, {
    translateY: [0, opts.distance ?? -80],
    ease: "linear",
    autoplay: onScroll({
      sync: true, // ties progress directly to scroll position, not time
      enter: "bottom top",
      leave: "top bottom",
    }),
  });
}

/** Slow, continuous breathing scale — used on The Door's central motif. */
export function breathingPulse(
  target: string | Element,
  opts: { duration?: number; scale?: number } = {}
) {
  return animate(target, {
    scale: [1, opts.scale ?? 1.06, 1],
    duration: opts.duration ?? 3400,
    loop: true,
    ease: "inOutSine",
  });
}

/** Ambient twinkling drift — used for the dust/firefly particles behind The Door. */
export function twinkleFloat(
  target: string | Element,
  opts: { amplitude?: number; duration?: number; delay?: number } = {}
) {
  return animate(target, {
    translateY: [0, -(opts.amplitude ?? 30), 0],
    opacity: [0, 1, 0],
    duration: opts.duration ?? 6000,
    delay: opts.delay ?? 0,
    loop: true,
    ease: "inOutSine",
  });
}

/** Aperture-style bloom used once, for The Door's tap-to-open moment. */
export function apertureBloom(
  target: string | Element,
  onComplete?: () => void
) {
  return animate(target, {
    scale: [1, 40],
    opacity: [1, 0],
    duration: 1100,
    ease: "inQuart",
    ...(onComplete ? { onComplete } : {}),
  });
}

export type { AnimationParams };
