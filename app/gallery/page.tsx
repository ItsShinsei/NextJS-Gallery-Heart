import SiteNav from "@/components/SiteNav";
import RevealWrapper from "@/components/RevealWrapper";
import GalleryGrid, { type GalleryPhoto } from "@/components/GalleryGrid";
import { getAllMemories, getAllTags } from "@/lib/getMemories";

export default function GalleryPage() {
  const memories = getAllMemories();
  const allTags = getAllTags();

  const photos: GalleryPhoto[] = memories.flatMap((memory) =>
    memory.media.map((src) => ({
      src,
      title: memory.title,
      tags: memory.tags,
    }))
  );

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <SiteNav />

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <RevealWrapper>
          <h1
            className="font-display text-4xl italic"
            style={{ color: "var(--ink)" }}
          >
            the gallery
          </h1>
          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
            every photo, out of order, the way memory actually works.
          </p>
        </RevealWrapper>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-32">
        <GalleryGrid photos={photos} allTags={allTags} />
      </section>
    </main>
  );
}
