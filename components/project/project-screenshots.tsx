import Image from "next/image";
import type { Project } from "@/lib/schema";

/** App screenshots: the first one full width, the rest in a two-column grid. */
export function ProjectScreenshots({ shots }: { shots: Project["screenshots"] }) {
  const [first, ...rest] = shots;
  if (!first) return null;
  return (
    <section aria-label="Screenshots" className="mt-12 flex flex-col gap-6">
      <Shot shot={first} sizes="(min-width: 1120px) 1072px, 100vw" priority />
      {rest.length > 0 ? (
        <div className={rest.length > 1 ? "grid gap-6 md:grid-cols-2" : "grid gap-6"}>
          {rest.map((s) => (
            <Shot
              key={s.src}
              shot={s}
              sizes="(min-width: 1120px) 524px, (min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Shot({
  shot,
  sizes,
  priority = false,
}: {
  shot: Project["screenshots"][number];
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <a href={shot.src} className="block overflow-hidden rounded-card border border-border">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="text-sm text-muted">{shot.caption}</figcaption>
    </figure>
  );
}
