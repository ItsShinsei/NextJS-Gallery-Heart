#!/usr/bin/env node
/**
 * Interactive helper for adding a new song to the playlist.
 *
 * Usage: npm run add-song
 *
 * What it does:
 *  - Asks for title, artist, an audio file path, and an optional note
 *  - If the file path points to a real file on disk, it copies it into
 *    public/audio/ automatically and records the right filename
 *  - Appends the entry to data/playlist.json
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAYLIST_FILE = path.join(ROOT, "data", "playlist.json");
const AUDIO_DIR = path.join(ROOT, "public", "audio");

const rl = createInterface({ input: stdin, output: stdout });
const ask = (question) => rl.question(question);

function readPlaylist() {
  if (!fs.existsSync(PLAYLIST_FILE)) return [];
  return JSON.parse(fs.readFileSync(PLAYLIST_FILE, "utf-8"));
}

async function main() {
  console.log("\n♪ Add a new song\n");

  const existing = readPlaylist();
  if (existing.length > 0) {
    console.log(
      `  Current playlist: ${existing.map((t) => t.title).join(", ")}`
    );
  }

  // --- Title ---
  const title = (await ask("Title: ")).trim() || "Untitled";

  // --- Artist ---
  const artist = (await ask("Artist: ")).trim() || "Unknown artist";

  // --- Audio file ---
  const rawPath = (await ask(
    "Audio file path — a real file path will be copied in automatically: "
  )).trim();

  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  let file = "";
  if (rawPath) {
    const absoluteCandidate = path.resolve(rawPath);
    if (fs.existsSync(absoluteCandidate) && fs.statSync(absoluteCandidate).isFile()) {
      const filename = path.basename(absoluteCandidate);
      const destination = path.join(AUDIO_DIR, filename);
      fs.copyFileSync(absoluteCandidate, destination);
      file = filename;
      console.log(`  Copied → public/audio/${filename}`);
    } else {
      // Not a real file on disk — assume it's already a filename sitting
      // in public/audio/ and use it as-is.
      file = path.basename(rawPath);
    }
  }

  // --- Note ---
  const note = (await ask("Note (optional — why this song, what it means): ")).trim();

  // --- Build entry ---
  const entry = { title, artist, file, note };

  // --- Write to data/playlist.json ---
  fs.mkdirSync(path.dirname(PLAYLIST_FILE), { recursive: true });
  existing.push(entry);
  fs.writeFileSync(PLAYLIST_FILE, JSON.stringify(existing, null, 2) + "\n");

  console.log(`\n♪ Added to data/playlist.json:\n`);
  console.log(JSON.stringify(entry, null, 2));
  console.log("\nDone. Run `npm run dev` (if it's not already running) to see it.\n");

  rl.close();
}

main().catch((err) => {
  console.error("Something went wrong:", err);
  rl.close();
  process.exit(1);
});
