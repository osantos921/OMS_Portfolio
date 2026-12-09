import { notFound } from "next/navigation";
import { WorkIndex } from "@/components/project/work-index";
import { categories, categoryLabel } from "@/lib/content";
import { Category } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Target of the middleware rewrite for /work?category=<x>. One static page per category.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ value }) => ({ category: value }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props) {
  const parsed = Category.safeParse((await params).category);
  if (!parsed.success) return {};
  return buildMetadata({
    title: `${categoryLabel(parsed.data)} · Work`,
    description: `${categoryLabel(parsed.data)} projects by Oscar Santos.`,
    path: `/work?category=${parsed.data}`,
  });
}

export default async function WorkCategoryPage({ params }: Props) {
  const parsed = Category.safeParse((await params).category);
  if (!parsed.success) notFound();
  return <WorkIndex category={parsed.data} />;
}
