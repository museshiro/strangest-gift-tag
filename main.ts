import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "To: Whoever shook me. From: The snow globe. We had a whole town in here.";

if (entry.trim().length === 0 || [...entry].length > 120) {
  throw new Error("gift tag must be 1-120 characters and not only whitespace");
}

// The grader reads /output/entry.txt; ENTRY_OUTPUT only redirects local runs.
const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
} catch {
  // The output directory may already exist or be provided by the harness.
}

writeFileSync(outputPath, entry, "utf8");
