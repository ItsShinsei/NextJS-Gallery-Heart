import Link from "next/link";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import RevealWrapper from "@/components/RevealWrapper";
import FloatingCard from "@/components/FloatingCard";
import { getChapters, getMemoriesByChapter } from "@/lib/getMemories";

export function generateStaticParams() {
  return getChapters().map((chapter) => ({ chapter: encodeURIComponent(chapter) }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const decodedChapter = decodeURIComponent(chapter);
  const memories = getMemoriesByChapter(decodedChapter);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <SiteNav />

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <RevealWrapper>
          <Link
            href="/timeline"
            className="text-xs tracking-[0.15em] uppercase"
            style={{ color: "var(--muted)" }}
          >
            ← all chapters
          </Link>
          <h1
            className="mt-4 font-display text-4xl italic"
            style={{ color: "var(--ink)" }}
          >
            {decodedChapter}
          </h1>
        </RevealWrapper>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col gap-16 px-6 pb-32">
        {memories.map((memory) => (
          <RevealWrapper key={memory.id}>
            <article
              className="rounded-3xl border p-6 sm:p-8"
              style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
            >
              <p className="text-xs" style={{ color: "var(--accent-gold)" }}>
                {new Date(memory.date).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h2
                className="mt-2 font-display text-2xl"
                style={{ color: "var(--ink)" }}
              >
                {memory.title}
              </h2>

              {memory.media.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {memory.media.map((src) => (
                    <FloatingCard key={src} amplitude={6}>
                      <div className="relative aspect-square overflow-hidden rounded-xl">
                        <Image
                          src={`/${src}`}
                          alt={memory.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 50vw, 33vw"
                        />
                      </div>
                    </FloatingCard>
                  ))}
                </div>
              )}

              <p
                className="mt-5 text-sm leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {memory.caption}
              </p>
            </article>
          </RevealWrapper>
        ))}
      </section>
    </main>
  );
}
