import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-wide px-4 py-24 sm:px-6">
      <p className="font-mono text-meta text-muted">404</p>
      <h1 className="mt-4 text-display">Page not found</h1>
      <p className="mt-6 max-w-reading text-lg text-muted">
        That page doesn&apos;t exist, or it moved. The work and case studies are a click away.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/work">Work</Link>
        </Button>
      </div>
    </div>
  );
}
