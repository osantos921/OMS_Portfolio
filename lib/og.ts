import { readFile } from "node:fs/promises";
import path from "node:path";

// Hex equivalents of the light-theme tokens (satori does not support OKLCH).
export const ogColors = {
  bg: "#fafaf7",
  border: "#d9d8d2",
  fg: "#151513",
  muted: "#605f59",
  accent: "#175b42", // ledger green, oklch(0.42 0.08 165)
} as const;

export const ogSize = { width: 1200, height: 630 } as const;

/**
 * Fonts for next/og, read from the pinned @fontsource packages at build time
 * (no network). Satori takes TTF/OTF/WOFF, not WOFF2, so the .woff files are used.
 */
const fontFile = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export async function ogFonts() {
  const [serif, serifItalic, mono] = await Promise.all([
    fontFile("newsreader", "newsreader-latin-400-normal.woff"),
    fontFile("newsreader", "newsreader-latin-400-italic.woff"),
    fontFile("ibm-plex-mono", "ibm-plex-mono-latin-400-normal.woff"),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Newsreader", data: serifItalic, weight: 400 as const, style: "italic" as const },
    { name: "Plex Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}
