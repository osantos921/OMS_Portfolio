import type { Metadata } from "next";
import { isPlaceholderUrl, site } from "@/content/site";
import type { CaseStudy, Project } from "./schema";

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain exists. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

type BuildMetadataInput = {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** OG image path. Defaults to the root app/opengraph-image.tsx. */
  ogImage?: string;
};

/** Unique title, description and canonical per page (plan §14). */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  ogImage = "/opengraph-image",
}: BuildMetadataInput): Metadata {
  const ogTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.title}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      // A page-level `openGraph` object replaces the parent's and also wins over
      // file-based images, so the image is always set explicitly here.
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}

const sameAs = () =>
  [site.links.linkedin, site.links.github].filter((url) => !isPlaceholderUrl(url));

const personRef = () => ({ "@type": "Person", name: site.name, url: siteUrl.toString() });

/** JSON-LD Person for the root layout. Deliberately no email or phone. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: [site.legalName, site.nickname],
    jobTitle: site.jobTitle,
    description: site.description,
    url: siteUrl.toString(),
    image: new URL(site.photo, siteUrl).toString(),
    sameAs: sameAs(),
    knowsAbout: site.knowsAbout,
  };
}

export function softwareApplicationJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.title,
    description: p.summary,
    applicationCategory: "BusinessApplication",
    url: p.links.live ?? absoluteUrl(`/work/${p.slug}`),
    author: personRef(),
    keywords: p.stack.join(", "),
  };
}

export function articleJsonLd(c: CaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: c.published,
    url: absoluteUrl(`/case-studies/${c.slug}`),
    mainEntityOfPage: absoluteUrl(`/case-studies/${c.slug}`),
    author: personRef(),
  };
}

/** Serialises JSON-LD safely for an inline <script> (no "</script>" breakout). */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
