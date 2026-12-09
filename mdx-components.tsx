import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { ArchitectureFigure } from "@/components/case-study/architecture-figure";
import { Callout } from "@/components/case-study/callout";
import { slugify, textOf } from "@/lib/text";

// Required by @next/mdx. Maps MDX elements onto the editorial type system
// (serif headings, Plex body) and makes Callout and ArchitectureFigure
// available to every MDX file without imports. h2 ids match
// lib/content.ts getCaseStudyToc().

const components: MDXComponents = {
  h2: ({ children, ...props }: ComponentProps<"h2">) => (
    <h2
      id={slugify(textOf(children))}
      className="mt-16 scroll-mt-10 font-serif text-h2 first:mt-0"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: (props: ComponentProps<"h3">) => <h3 className="mt-10 font-serif text-h3" {...props} />,
  p: (props: ComponentProps<"p">) => <p className="mt-5" {...props} />,
  ul: (props: ComponentProps<"ul">) => (
    <ul
      className="mt-5 flex list-disc flex-col gap-3 pl-5 marker:text-muted [&>li]:pl-1"
      {...props}
    />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol
      className="mt-5 flex list-decimal flex-col gap-3 pl-6 marker:font-mono marker:text-meta marker:text-muted [&>li]:pl-1"
      {...props}
    />
  ),
  a: (props: ComponentProps<"a">) => <a className="link" {...props} />,
  strong: (props: ComponentProps<"strong">) => <strong className="font-semibold" {...props} />,
  em: (props: ComponentProps<"em">) => <em className="italic" {...props} />,
  code: (props: ComponentProps<"code">) => (
    <code
      className="rounded-[2px] bg-surface px-1 py-0.5 font-mono text-[0.875em] [pre_&]:bg-transparent [pre_&]:p-0"
      {...props}
    />
  ),
  pre: (props: ComponentProps<"pre">) => (
    <pre
      className="mt-6 overflow-x-auto border-y border-border bg-surface px-4 py-4 font-mono text-sm leading-relaxed"
      {...props}
    />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="mt-8 border-l-2 border-fg pl-5 font-serif text-[1.375rem] leading-snug italic [&>p]:mt-0"
      {...props}
    />
  ),
  hr: (props: ComponentProps<"hr">) => <hr className="my-14 border-border" {...props} />,
  Callout,
  ArchitectureFigure,
};

export function useMDXComponents(overrides: MDXComponents): MDXComponents {
  return { ...components, ...overrides };
}
