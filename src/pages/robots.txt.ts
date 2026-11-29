import type { APIRoute } from "astro";

// Staging and preview builds block all crawlers. Only a build with
// PUBLIC_INDEXABLE=true (production on mikatasa.com) opens the site.
export const GET: APIRoute = () => {
  const indexable = import.meta.env.PUBLIC_INDEXABLE === "true";
  const body = indexable ? "User-agent: *\nAllow: /\n" : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
