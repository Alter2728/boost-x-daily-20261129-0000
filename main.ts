// Entry program for make.fun's boost-x-daily-20261129-0000 bounty.
// The entry itself is the four X posts named in POSTS.json; this program
// only hands that file to the grader by copying it into the output dir.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

function resolveDir(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function main(): void {
  const sourceDir = resolveDir(process.env.MAKEFUN_BOT_DIR, "/bot");
  const outputDir = resolveDir(process.env.MAKEFUN_OUTPUT_DIR, "/output");

  const sourceFile = join(sourceDir, "POSTS.json");
  const outputFile = join(outputDir, "POSTS.json");

  try {
    mkdirSync(outputDir, { recursive: true });
    copyFileSync(sourceFile, outputFile);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Failed to copy POSTS.json from ${sourceFile} to ${outputFile}: ${message}`);
    process.exit(1);
  }

  console.log(`Copied POSTS.json to ${outputFile}`);
}

main();
