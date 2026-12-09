import type { TocItem } from "@/lib/content";

/** In-page contents. Sticky beside the prose on >=1024px, inline above it on mobile. */
export function Toc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-10">
      <p className="border-b border-border pb-2 text-meta text-muted">Contents</p>
      <ol className="mt-3 flex flex-col gap-1.5 text-[0.9375rem]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-muted underline-offset-[0.22em] transition-colors duration-150 hover:text-fg hover:underline hover:decoration-accent"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
