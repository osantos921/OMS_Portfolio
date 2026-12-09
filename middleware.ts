import { NextResponse, type NextRequest } from "next/server";
import { CATEGORY_VALUES } from "@/lib/categories";

const categories = new Set<string>(CATEGORY_VALUES);

/**
 * Keeps /work fully static while honouring the shareable `?category=` URL
 * from plan §13: /work?category=saas is served by the pre-rendered
 * /work/category/saas page. Unknown categories fall through to "All".
 */
export function middleware(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  if (category && categories.has(category)) {
    const url = request.nextUrl.clone();
    url.pathname = `/work/category/${category}`;
    url.search = "";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: "/work" };
