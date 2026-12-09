import Image from "next/image";
import type { Project } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * App screenshots as numbered figures: the first full width, the rest in a
 * two-column grid. Each image links to the full-size file.
 */
export function ProjectScreenshots({
  shots,
  className,
}: {
  shots: Project["screenshots"];
  className?: string;
}) {
  const [first, ...rest] = shots;
  if (!first) return null;
  return (
    <section aria-label="Screenshots" className={cn("flex flex-col gap-10", className)}>
      <Shot shot={first} n={1} sizes="(min-width: 1200px) 1120px, 100vw" priority />
      {rest.length > 0 ? (
        <div className={cn("grid gap-10", rest.length > 1 && "md:grid-cols-2 md:gap-8")}>
          {rest.map((s, i) => (
            <Shot
              key={s.src}
              shot={s}
              n={i + 2}
              sizes={
                rest.length > 1
                  ? "(min-width: 1200px) 544px, (min-width: 768px) 50vw, 100vw"
                  : "(min-width: 1200px) 1120px, 100vw"
              }
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Shot({
  shot,
  n,
  sizes,
  priority = false,
}: {
  shot: Project["screenshots"][number];
  n: number;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <a
        href={shot.src}
        className="block overflow-hidden border border-border bg-surface transition-colors duration-150 hover:border-fg/40"
      >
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
      <figcaption className="mt-3 flex max-w-reading gap-3 text-[0.9375rem] text-muted">
        <span className="shrink-0 font-mono text-meta leading-[1.6rem] text-fg">Fig. {n}</span>
        <span>{shot.caption}</span>
      </figcaption>
    </figure>
  );
}
