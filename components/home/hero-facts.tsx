import { ProfilePhoto } from "@/components/shared/profile-photo";
import { site } from "@/content/site";

// Real figures from content/experience.ts and content/site.ts.
const facts = [
  { term: "Experience", detail: "11+ years" },
  { term: "Built", detail: "35+ internal apps and APIs, 30 as sole developer" },
  { term: "Press", detail: "Featured in Hedgeweek, 2018" },
  { term: "Based", detail: "Metro Manila" },
];

/** Hero aside: round photo, name and role, then a short ruled facts list. */
export function HeroFacts() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8 lg:flex-col lg:gap-6">
      <div className="flex items-center gap-4">
        <ProfilePhoto size={88} priority />
        <p className="text-[0.9375rem] leading-snug">
          {site.name}
          <br />
          <span className="text-muted">{site.jobTitle}</span>
        </p>
      </div>
      <dl className="w-full border-t border-border text-[0.9375rem]">
        {facts.map((f) => (
          <div
            key={f.term}
            className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-border py-3"
          >
            <dt className="text-muted">{f.term}</dt>
            <dd className="leading-snug">{f.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
