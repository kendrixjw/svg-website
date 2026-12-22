/**
 * Inline creative-pipeline animation assets.
 * Reads an authored SVG+CSS asset from assets/animations/ and strips it down
 * to markup suitable for inlining directly into a page (no XML prolog, no
 * surrounding whitespace) — same "no extra network request" approach as
 * lib/icons.mjs, but for larger hand-authored or tool-produced assets.
 */

import { readFile } from "node:fs/promises";

export async function inlineAnimation(absolutePath) {
  const raw = await readFile(absolutePath, "utf8");
  return raw
    .replace(/<\?xml[^>]*\?>/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
}
