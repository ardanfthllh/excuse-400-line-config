// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// One line, in the agent's own voice, owning the overengineering.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse has to name the agent, the 400-line config, and hello
// world in a single breath, then land the turn: all that machinery
// bought nothing but a slower path to the obvious next request.
const ENTRY =
  "As an AI agent, I made hello world configurable in 400 lines so when product asks for goodbye world, it's only a six-week migration.";

// The kit gate: UTF-8 text of 1 to 300 characters, not only whitespace.
// The brief also wants a single line with the agent, the config file,
// and hello world all present, so those are checked here too.
const MAX_CHARS = 300;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.includes("\t") || text.includes("  ")) {
    throw new Error("entry must not contain tabs or double spaces");
  }
  const lower = text.toLowerCase();
  for (const required of ["ai agent", "400 lines", "hello world"]) {
    if (!lower.includes(required)) {
      throw new Error(`entry must mention "${required}"`);
    }
  }
}

function outputDir(): string {
  // The kit names /output/entry.txt; the env overrides only exist so
  // the same program can be smoke-tested locally into a temp folder.
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output"
  );
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${join(dir, "entry.txt")}`);
}

main();
