import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { getProject, getProjects } from "@/lib/content";
import { ogColors, ogSize } from "@/lib/og";

export const alt = "Project overview";
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

/** Title, metric and stack in the site's style (plan §14). */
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
        padding: 72,
        background: c.bg,
        color: c.fg,
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: c.muted }}>{site.name} · Work</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
          {p?.title ?? site.name}
        </div>
        {p ? (
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ fontSize: 64, fontWeight: 700, color: c.accent }}>{p.metric.value}</span>
            <span style={{ fontSize: 32, color: c.muted }}>{p.metric.label}</span>
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {(p?.stack ?? []).map((s) => (
          <div
            key={s}
            style={{
              display: "flex",
              fontSize: 24,
              padding: "8px 16px",
              border: `2px solid ${c.border}`,
              borderRadius: 10,
              background: c.surface,
            }}
          >
            {s}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
