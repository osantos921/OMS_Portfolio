import { RichText } from "@/components/shared/rich-text";
import type { TocItem } from "@/lib/content";
import type { Project } from "@/lib/schema";

/** The 7-part project template. Ids feed the in-page TOC. */
export const projectSectionToc: TocItem[] = [
  { id: "background", label: "Background" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "architecture", label: "Architecture" },
  { id: "challenges", label: "Challenges" },
  { id: "lessons", label: "Lessons" },
  { id: "next", label: "Next" },
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-muted">
      {items.map((item) => (
        <li key={item} className="pl-1">
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

export function ProjectSections({ sections }: { sections: Project["sections"] }) {
  const blocks: Record<string, React.ReactNode> = {
    background: (
      <p>
        <RichText text={sections.background} />
      </p>
    ),
    problem: (
      <p>
        <RichText text={sections.problem} />
      </p>
    ),
    solution: (
      <p>
        <RichText text={sections.solution} />
      </p>
    ),
    architecture: (
      <p>
        <RichText text={sections.architecture} />
      </p>
    ),
    challenges: <List items={sections.challenges} />,
    lessons: <List items={sections.lessons} />,
    next: <List items={sections.next} />,
  };

  return (
    <div className="flex flex-col gap-14">
      {projectSectionToc.map(({ id, label }) => (
        <section key={id} aria-labelledby={id} className="scroll-mt-10">
          <h2 id={id} className="font-serif text-h2">
            {label}
          </h2>
          <div className="mt-5">{blocks[id]}</div>
        </section>
      ))}
    </div>
  );
}
