import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogColors, ogFonts, ogSize } from "@/lib/og";

export const alt = `${site.name} · ${site.title}`;
export const size = ogSize;
export const contentType = "image/png";

/** Paper, ink serif headline, one ledger-green rule (matches the site). */
export default async function Image() {
  const c = ogColors;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background: c.bg,
        color: c.fg,
        fontFamily: "Newsreader",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          borderBottom: `1px solid ${c.fg}`,
          paddingBottom: 20,
        }}
      >
        <span style={{ fontSize: 34 }}>{site.name}</span>
        <span style={{ fontFamily: "Plex Mono", fontSize: 20, color: c.muted }}>
          Senior .NET · Full-stack TypeScript
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2 }}>
          I build the systems that hold a business&apos;s records together.
        </div>
        <div
          style={{
            fontSize: 40,
            lineHeight: 1.2,
            marginTop: 20,
            color: c.muted,
            fontStyle: "italic",
          }}
        >
          Ledgers, deliveries, enrollments, hiring pipelines.
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 56, height: 4, background: c.accent }} />
        <span style={{ fontFamily: "Plex Mono", fontSize: 20, color: c.muted }}>
          11+ years · 35+ internal apps and APIs · Metro Manila
        </span>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
