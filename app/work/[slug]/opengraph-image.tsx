import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { categoryLabel, getProject, getProjects } from "@/lib/content";
import { ogColors, ogFonts, ogSize } from "@/lib/og";

export const alt = "Project overview";
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

/** Serif title, the problem line, metric and stack, in the site's editorial style. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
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
          {p ? `Work · ${categoryLabel(p.category)} · ${p.year}` : "Work"}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -3 }}>
          {p?.title ?? site.name}
        </div>
        {p ? (
          <div
            style={{
              fontSize: 38,
              lineHeight: 1.25,
              marginTop: 24,
              color: c.muted,
              fontStyle: "italic",
              maxWidth: 960,
            }}
          >
            {p.summary}
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 56, height: 4, background: c.accent }} />
        <span style={{ fontFamily: "Plex Mono", fontSize: 20, color: c.muted }}>
          {p ? `${p.metric.value} ${p.metric.label}  ·  ${p.stack.join(" · ")}` : ""}
        </span>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
