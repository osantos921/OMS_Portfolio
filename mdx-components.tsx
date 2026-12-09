import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { ArchitectureFigure } from "@/components/case-study/architecture-figure";
import { Callout } from "@/components/case-study/callout";
import { slugify, textOf } from "@/lib/text";

// Required by @next/mdx. Maps MDX elements onto the design system and makes
// Callout and ArchitectureFigure available to every MDX file without imports.
// h2 ids match lib/content.ts getCaseStudyToc().

const components: MDXComponents = {
  h2: ({ children, ...props }: ComponentProps<"h2">) => (
    <h2 id={slugify(textOf(children))} className="mt-12 scroll-mt-24 text-h2 first:mt-0" {...props}>
      {children}
    </h2>
  ),
  h3: (props: ComponentProps<"h3">) => <h3 className="mt-8 text-h3" {...props} />,
  p: (props: ComponentProps<"p">) => <p className="mt-4" {...props} />,
  ul: (props: ComponentProps<"ul">) => (
    <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 marker:text-muted" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol
      className="mt-4 flex list-decimal flex-col gap-2 pl-5 marker:font-mono marker:text-muted"
      {...props}
    />
  ),
  a: (props: ComponentProps<"a">) => <a className="link" {...props} />,
  code: (props: ComponentProps<"code">) => (
    <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.9em]" {...props} />
  ),
  pre: (props: ComponentProps<"pre">) => (
    <pre
      className="mt-4 overflow-x-auto rounded-card border border-border bg-surface p-4 font-mono text-sm"
      {...props}
    />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote className="mt-4 border-l-2 border-border pl-4 text-muted" {...props} />
  ),
  Callout,
  ArchitectureFigure,
};

export function useMDXComponents(overrides: MDXComponents): MDXComponents {
  return { ...components, ...overrides };
}
