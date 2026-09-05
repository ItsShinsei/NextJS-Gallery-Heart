import SiteNav from "@/components/SiteNav";
import RevealWrapper from "@/components/RevealWrapper";
import NoteCard from "@/components/NoteCard";
import { getAllMemories } from "@/lib/getMemories";

export default function NotesPage() {
  const notes = getAllMemories().filter((m) => m.type === "note");

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <SiteNav />

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <RevealWrapper>
          <h1
            className="font-display text-4xl italic"
            style={{ color: "var(--ink)" }}
          >
            notes
          </h1>
          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
            Every words that mean so much to us.
          </p>
        </RevealWrapper>
      </section>

      <section className="mx-auto flex max-w-xl flex-col gap-6 px-6 pb-32">
        <RevealWrapper staggerChildren={100} className="flex flex-col gap-6">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              title={note.title}
              date={note.date}
              body={note.caption}
            />
          ))}
        </RevealWrapper>
      </section>
    </main>
  );
}
