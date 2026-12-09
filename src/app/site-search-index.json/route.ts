import { buildSiteSearchIndex } from "@/lib/home/site-search-index";

/** Static JSON for the homepage "Find anything" search. Fetched by the browser only when the box is used. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSiteSearchIndex(), {
    headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=86400" },
  });
}
