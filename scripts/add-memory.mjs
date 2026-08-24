#!/usr/bin/env node
/**
 * Interactive helper for adding a new memory without hand-editing JSON.
 *
 * Usage: npm run add-memory
 *
 * What it does:
 *  - Asks for date, type, title, chapter, photos, caption, tags
 *  - If a photo answer points to a real file on disk (anywhere), it copies
 *    that file into public/photos/{year}/ and records the right relative
 *    path automatically
 *  - Appends the finished entry to data/memories/{year}.json, creating
 *    that file if it's a new year
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MEMORIES_DIR = path.join(ROOT, "data", "memories");
const PHOTOS_DIR = path.join(ROOT, "public", "photos");

const rl = createInterface({ input: stdin, output: stdout });
const ask = (question) => rl.question(question);

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function listExistingChapters() {
  if (!fs.existsSync(MEMORIES_DIR)) return [];
  const files = fs.readdirSync(MEMORIES_DIR).filter((f) => f.endsWith(".json"));
  const chapters = new Set();
  for (const file of files) {
    const entries = JSON.parse(fs.readFileSync(path.join(MEMORIES_DIR, file), "utf-8"));
    entries.forEach((e) => chapters.add(e.chapter));
  }
  return Array.from(chapters);
}

async function main() {
  console.log("\n✦ Add a new memory\n");

  // --- Date ---
  const today = new Date().toISOString().slice(0, 10);
  let date = (await ask(`Date (YYYY-MM-DD) [${today}]: `)).trim() || today;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.log("  That didn't look like YYYY-MM-DD, using today instead.");
    date = today;
  }
  const year = date.slice(0, 4);

  // --- Type ---
  let type = (await ask("Type — photo or note [photo]: ")).trim().toLowerCase() || "photo";
  if (type !== "photo" && type !== "note") type = "photo";

  // --- Title ---
  const title = (await ask("Title: ")).trim() || "Untitled memory";

  // --- Chapter ---
  const existingChapters = listExistingChapters();
  if (existingChapters.length > 0) {
    console.log(`  Existing chapters: ${existingChapters.join(", ")}`);
  }
  const chapter = (await ask("Chapter (existing or new): ")).trim() || "Uncategorized";

  // --- Photos (only if type === photo) ---
  const media = [];
  if (type === "photo") {
    const raw = await ask(
      "Photo path(s), comma-separated — a real file path will be copied in automatically: "
    );
    const candidates = raw
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    const targetDir = path.join(PHOTOS_DIR, year);
    fs.mkdirSync(targetDir, { recursive: true });

    for (const candidate of candidates) {
      const absoluteCandidate = path.resolve(candidate);
      if (fs.existsSync(absoluteCandidate) && fs.statSync(absoluteCandidate).isFile()) {
        const filename = path.basename(absoluteCandidate);
        const destination = path.join(targetDir, filename);
        fs.copyFileSync(absoluteCandidate, destination);
        media.push(`photos/${year}/${filename}`);
        console.log(`  Copied → public/photos/${year}/${filename}`);
      } else {
        // Not a real file on disk — assume it's already a relative path
        // under public/ (e.g. "photos/2025/foo.jpg") and use it as-is.
        media.push(candidate.replace(/^\/?(public\/)?/, ""));
      }
    }
  }

  // --- Caption ---
  const caption = (await ask("Caption / note text: ")).trim();

  // --- Tags ---
  const tagsRaw = await ask("Tags, comma-separated (e.g. trips, favorites): ");
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  // --- Build entry ---
  const id = `${date}-${slugify(title) || "memory"}`;
  const entry = { id, date, type, title, media, caption, tags, chapter };

  // --- Write to data/memories/{year}.json ---
  fs.mkdirSync(MEMORIES_DIR, { recursive: true });
  const targetFile = path.join(MEMORIES_DIR, `${year}.json`);
  const existing = fs.existsSync(targetFile)
    ? JSON.parse(fs.readFileSync(targetFile, "utf-8"))
    : [];
  existing.push(entry);
  fs.writeFileSync(targetFile, JSON.stringify(existing, null, 2) + "\n");

  console.log(`\n✦ Added to data/memories/${year}.json:\n`);
  console.log(JSON.stringify(entry, null, 2));
  console.log("\nDone. Run `npm run dev` (if it's not already running) to see it.\n");

  rl.close();
}

main().catch((err) => {
  console.error("Something went wrong:", err);
  rl.close();
  process.exit(1);
});
