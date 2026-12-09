import type { TocItem } from "@/lib/content";

/** In-page TOC. Sticky beside the prose on >=1024px, inline above it on mobile. */
export function Toc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-24">
      <p className="font-mono text-meta text-muted">On this page</p>
      <ol className="mt-3 flex flex-col gap-2 border-l border-border pl-4 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-fg underline-offset-4 hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
