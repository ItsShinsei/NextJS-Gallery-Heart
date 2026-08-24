"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import FloatingCard from "@/components/FloatingCard";
import RevealWrapper from "@/components/RevealWrapper";

export type GalleryPhoto = {
  src: string;
  title: string;
  tags: string[];
};

export default function GalleryGrid({
  photos,
  allTags,
}: {
  photos: GalleryPhoto[];
  allTags: string[];
}) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      activeTag ? photos.filter((p) => p.tags.includes(activeTag)) : photos,
    [photos, activeTag]
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        <TagPill
          label="all"
          active={activeTag === null}
          onClick={() => setActiveTag(null)}
        />
        {allTags.map((tag) => (
          <TagPill
            key={tag}
            label={tag}
            active={activeTag === tag}
            onClick={() => setActiveTag(tag)}
          />
        ))}
      </div>

      {/* key={activeTag} forces remount on filter change, so items reveal again */}
      <RevealWrapper
        key={activeTag ?? "all"}
        staggerChildren={60}
        className="columns-2 gap-3 sm:columns-3 [&>*]:mb-3"
      >
        {filtered.map((photo) => (
          // Outer div is what RevealWrapper's stagger targets (opacity/enter
          // translateY). FloatingCard animates its own inner div, so the two
          // animations never fight over the same node's translateY.
          <div key={photo.src}>
            <FloatingCard amplitude={5}>
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={`/${photo.src}`}
                  alt={photo.title}
                  width={400}
                  height={400}
                  className="w-full object-cover"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
              </div>
            </FloatingCard>
          </div>
        ))}
      </RevealWrapper>
    </div>
  );
}

function TagPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors"
      style={{
        borderColor: active ? "var(--accent-rose)" : "var(--line)",
        color: active ? "var(--accent-rose)" : "var(--muted)",
        background: active ? "rgba(227,165,160,0.08)" : "transparent",
      }}
    >
      {label}
    </button>
  );
}
