"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { Howl } from "howler";
import playlist from "@/data/playlist.json";

/**
 * Fixed, persistent music player. Lives in the root layout (outside any
 * page-specific content) so it keeps playing as the visitor moves between
 * The Door, the timeline, the gallery, and so on.
 *
 * Browsers block audio autoplay with sound until a real user gesture.
 * The Door's "tap to open" click *is* that gesture — it dispatches a
 * window "archive:play-music" event, which this component listens for,
 * so the music can start the moment she taps in, without needing a
 * second "press play" click later.
 */
export default function MusicPlayer() {
  const howlRef = useRef<Howl | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const ready = playlist.length > 0;

  const track = playlist[trackIndex];

  useEffect(() => {
    if (!showDetails || !detailsRef.current) return;

    const animation = animate(detailsRef.current, {
      opacity: [0, 1],
      translateY: [14, 0],
      scale: [0.94, 1],
      duration: 420,
      ease: "outQuart",
    });

    return () => {
      animation.pause();
    };
  }, [showDetails]);

  // (Re)build the Howl instance whenever the track changes.
  useEffect(() => {
    if (!track) return;

    const howl = new Howl({
      src: [`/audio/${track.file}`],
      html5: true,
      volume: 0.55,
      onend: () => {
        setTrackIndex((i) => (i + 1) % playlist.length);
      },
    });
    howlRef.current = howl;

    if (isPlaying) howl.play();

    return () => {
      howl.unload();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex]);

  // Listen for the Door's "tap to open" gesture.
  useEffect(() => {
    function handlePlayRequest() {
      howlRef.current?.play();
      setIsPlaying(true);
    }
    window.addEventListener("archive:play-music", handlePlayRequest);
    return () =>
      window.removeEventListener("archive:play-music", handlePlayRequest);
  }, []);

  function toggle() {
    const howl = howlRef.current;
    if (!howl) return;
    if (isPlaying) {
      howl.pause();
    } else {
      howl.play();
    }
    setIsPlaying(!isPlaying);
  }

  function next() {
    setIsPlaying(true);
    setTrackIndex((i) => (i + 1) % playlist.length);
  }

  if (!ready || !track) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border px-3 py-2.5 backdrop-blur-md sm:px-4"
      style={{
        background: "rgba(36, 26, 46, 0.75)",
        borderColor: "var(--line)",
      }}
    >
      {showDetails && (
        <div
          ref={detailsRef}
          id="music-details"
          role="dialog"
          aria-label="Song details"
          className="absolute bottom-full right-0 mb-3 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border p-4 shadow-xl sm:hidden"
          style={{
            background: "var(--bg-soft)",
            borderColor: "var(--line)",
          }}
        >
          <p
            className="text-sm leading-snug"
            style={{ color: "var(--ink)", fontFamily: "var(--font-body)" }}
          >
            {track.title}
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
            {track.artist}
          </p>
          <p
            className="mt-3 border-t pt-3 text-xs leading-relaxed"
            style={{ color: "var(--ink-muted)", borderColor: "var(--line)" }}
          >
            {track.note}
          </p>
        </div>
      )}

      <button
        onClick={toggle}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-105"
        style={{ background: "var(--accent-rose)", color: "var(--bg)" }}
      >
        {isPlaying ? "❙❙" : "▶"}
      </button>

      <div className="hidden sm:block leading-tight max-w-[140px]">
        <p
          className="truncate text-xs"
          style={{ color: "var(--ink)", fontFamily: "var(--font-body)" }}
        >
          {track.title}
        </p>
        <p className="truncate text-[11px]" style={{ color: "var(--muted)" }}>
          {track.artist}
        </p>
      </div>

      <button
        onClick={() => setShowDetails((visible) => !visible)}
        aria-label={showDetails ? "Hide song details" : "Show song details"}
        aria-controls="music-details"
        aria-expanded={showDetails}
        className="flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors hover:bg-white/10 sm:hidden"
        style={{
          color: "var(--ink)",
          transform: showDetails ? "rotate(18deg)" : "rotate(0deg)",
          transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        ♪
      </button>

      <button
        onClick={next}
        aria-label="Next song"
        className="text-sm opacity-70 transition-opacity hover:opacity-100"
        style={{ color: "var(--ink)" }}
      >
        ⇥
      </button>
    </div>
  );
}
