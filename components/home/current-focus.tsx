import { Section } from "@/components/shared/section";

const focus = [
  "Taking ARK Tracking from pre-release to a first paying fleet",
  "Growing VAHub from one company to multi-tenant",
  "Moving into a Tech Lead role",
];

/** "Current focus" as a numbered, ruled list. Update each quarter. */
export function CurrentFocus() {
  return (
    <Section id="focus" title="Current focus">
      <ol className="border-t border-border">
        {focus.map((item, i) => (
          <li
            key={item}
            className="flex gap-6 border-b border-border py-4 font-serif text-[1.375rem] leading-snug"
          >
            <span aria-hidden="true" className="w-6 shrink-0 pt-1.5 font-mono text-meta text-muted">
              {i + 1}.
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
