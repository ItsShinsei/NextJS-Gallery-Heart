import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import RevealWrapper from "@/components/RevealWrapper";
import { getChapters, getMemoriesByChapter } from "@/lib/getMemories";

export default function TimelinePage() {
  const chapters = getChapters();

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <SiteNav />

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <RevealWrapper>
          <h1
            className="font-display text-4xl italic"
            style={{ color: "var(--ink)" }}
          >
            every chapter, so far
          </h1>
          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
            this keeps growing — check back whenever you want to remember something.
          </p>
        </RevealWrapper>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-32">
        <RevealWrapper staggerChildren={120} className="flex flex-col gap-4">
          {chapters.map((chapter) => {
            const count = getMemoriesByChapter(chapter).length;
            return (
              <Link
                key={chapter}
                href={`/timeline/${encodeURIComponent(chapter)}`}
                className="group flex items-center justify-between rounded-2xl border px-6 py-5 transition-colors"
                style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
              >
                <span
                  className="font-display text-xl"
                  style={{ color: "var(--ink)" }}
                >
                  {chapter}
                </span>
                <span className="text-xs" style={{ color: "var(--muted)" }}>
                  {count} {count === 1 ? "memory" : "memories"} →
                </span>
              </Link>
            );
          })}
        </RevealWrapper>
      </section>
    </main>
  );
}
