import fs from "fs";
import path from "path";

export type Memory = {
  id: string;
  date: string; // ISO date, e.g. "2025-02-14"
  type: "photo" | "note";
  title: string;
  media: string[]; // paths relative to /public, e.g. "photos/2025/foo.jpg"
  caption: string;
  tags: string[];
  chapter: string;
};

const MEMORIES_DIR = path.join(process.cwd(), "data", "memories");

/**
 * Reads every *.json file in data/memories/, merges them, and sorts by
 * date (newest first). This is the only place that needs to know the
 * files exist — dropping in a new data/memories/2026.json is enough to
 * extend the archive, no code changes required.
 *
 * Server-side only (uses Node's fs) — call this from server components
 * or route handlers, not from "use client" components.
 */
export function getAllMemories(): Memory[] {
  const files = fs
    .readdirSync(MEMORIES_DIR)
    .filter((f) => f.endsWith(".json"));

  const all: Memory[] = files.flatMap((file) => {
    const raw = fs.readFileSync(path.join(MEMORIES_DIR, file), "utf-8");
    return JSON.parse(raw) as Memory[];
  });

  return all.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/** Chapters in first-seen order (newest chapter first, since memories are sorted newest-first). */
export function getChapters(): string[] {
  const memories = getAllMemories();
  const seen = new Set<string>();
  const chapters: string[] = [];
  for (const memory of memories) {
    if (!seen.has(memory.chapter)) {
      seen.add(memory.chapter);
      chapters.push(memory.chapter);
    }
  }
  return chapters;
}

export function getMemoriesByChapter(chapter: string): Memory[] {
  return getAllMemories().filter(
    (m) => m.chapter.toLowerCase() === decodeURIComponent(chapter).toLowerCase()
  );
}

/** Every distinct tag across the archive, for the gallery's filter UI. */
export function getAllTags(): string[] {
  const memories = getAllMemories();
  const tags = new Set<string>();
  memories.forEach((m) => m.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}
