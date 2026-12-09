import { WorkIndex } from "@/components/project/work-index";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Work",
  description:
    "Multi-tenant SaaS, client systems, .NET desktop and fund-accounting tools by a full-stack developer in the Philippines.",
  path: "/work",
});

// Static. `?category=` is handled by middleware.ts, which rewrites to the
// pre-rendered /work/category/<category> page, so this route never reads
// searchParams and stays SSG.
export default function WorkPage() {
  return <WorkIndex />;
}
