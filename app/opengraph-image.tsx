import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogColors, ogSize } from "@/lib/og";

export const alt = `${site.name} · ${site.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  const c = ogColors;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: c.bg,
        color: c.fg,
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: c.muted }}>{site.name}</div>
      <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.1 }}>
        I build the systems that hold a business&apos;s records together.
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 26, color: c.muted }}
      >
        {[
          "ADR-0003  Tenant scope comes from the session, never the URL",
          "VAHub     The model judges. Code computes the score.",
        ].map((row) => (
          <div
            key={row}
            style={{ display: "flex", borderLeft: `4px solid ${c.accent}`, paddingLeft: 16 }}
          >
            {row}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
