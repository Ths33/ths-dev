import type { APIRoute } from "astro";
import { copy, SITE_URL, CONTENT_UPDATED } from "../content/site";

export const GET: APIRoute = () => {
  const paths = ["/", "/pt/", "/cases/", "/pt/cases/", "/experience/", "/pt/experience/", "/stack/", "/pt/stack/", "/contact/", "/pt/contact/", "/cv/", "/pt/cv/", "/playground/tracking/", "/pt/playground/tracking/"];
  for (const c of copy.en.cases) {
    paths.push(`/cases/${c.slug}/`, `/pt/cases/${c.slug}/`);
  }
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${CONTENT_UPDATED}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
