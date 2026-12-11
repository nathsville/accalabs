import { readFile } from "node:fs/promises";
import path from "node:path";
import { requestOrigin } from "../../lib/request-origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const pages = new Set([
  "index", "work", "about", "pricing", "contact", "project", "danke",
  "impressum", "datenschutz", "agb",
]);

export async function GET(
  request: Request,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await context.params;
  const page = slug.length === 0 ? "index" : slug.length === 1 ? slug[0].replace(/\.html$/, "") : "";

  if (!pages.has(page)) {
    return new Response("<!doctype html><html lang=\"en\"><meta name=\"viewport\" content=\"width=device-width\"><title>Not found</title><body style=\"background:#f3f0e7;color:#121212;font:20px system-ui;padding:10vw\"><h1>Page not found.</h1><a href=\"/\">Back to the homepage →</a></body></html>", {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  let html = await readFile(path.join(process.cwd(), "content", "pages", `${page}.html`), "utf8");
  const siteUrl = (process.env.SITE_URL || requestOrigin(request)).replace(/\/$/, "");
  // Do not attribute canonical/social URLs of a local replica to the reference domain.
  html = html.replaceAll("https://sbwebdesign.ch", siteUrl).replaceAll("https://accalabs.ch", siteUrl);
  html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex,nofollow" />');

  if (page === "project") {
    html = html.replace("</head>", '<script src="/replica/metadata.js" defer></script>\n</head>');
  }

  if (page === "contact") {
    html = html.replace('action="kontakt.php"', 'action="/api/contact"');
    // Capture submit before the vendor handler so an unconfigured form can never
    // silently send a real visitor to the reference studio's email address.
    html = html.replace("</head>", '<script src="/replica/contact.js" defer></script>\n</head>');
  }

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
