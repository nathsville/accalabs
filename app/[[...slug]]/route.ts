import { readFile } from "node:fs/promises";
import path from "node:path";
import { projects } from "../../content/profile.mjs";
import { requestOrigin } from "../../lib/request-origin";
import { resolveSiteUrl } from "../../lib/site-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const pages = new Set([
  "index", "work", "about", "pricing", "contact", "project", "danke",
  "impressum", "datenschutz", "agb",
]);

// Public Search Console URL-prefix token. Keeping it in the head preserves the
// property verification across deployments.
const GOOGLE_SITE_VERIFICATION = "B7r_Wkm39WXUOSBzseXuxTmL685xELueLvPn7pZUwik";

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[character]!));

function notFound(): Response {
  return new Response("<!doctype html><html lang=\"en\"><head><meta name=\"viewport\" content=\"width=device-width\"><meta name=\"robots\" content=\"noindex\"><title>Not found</title></head><body style=\"background:#f4f0e6;color:#20251f;font:20px system-ui;padding:10vw\"><h1>Page not found.</h1><a href=\"/\">Back to the homepage →</a></body></html>", {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await context.params;
  const page = slug.length === 0 ? "index" : slug.length === 1 ? slug[0].replace(/\.html$/, "") : "";

  if (!pages.has(page)) return notFound();

  const projectSlug = page === "project" ? new URL(request.url).searchParams.get("p") : null;
  const project = projectSlug ? projects.find(item => item.slug === projectSlug) : undefined;
  if (page === "project" && !project) return notFound();

  let html = await readFile(path.join(process.cwd(), "content", "pages", `${page}.html`), "utf8");
  html = html.replace("<head>", `<head>\n<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}">`);
  const siteUrl = resolveSiteUrl(requestOrigin(request));
  // Do not attribute canonical/social URLs of a local replica to the reference domain.
  html = html.replaceAll("https://sbwebdesign.ch", siteUrl).replaceAll("https://accalabs.ch", siteUrl);
  // Social crawlers need absolute image URLs.
  html = html.replaceAll('content="/brand/social.png"', `content="${siteUrl}/brand/social.png"`);

  if (page === "project" && project) {
    const fullTitle = `${project.title} — accalabs project`;
    const title = fullTitle.length <= 60 ? fullTitle : `${project.title} – accalabs`;
    const description = project.intro;
    const canonical = `${siteUrl}/project?p=${encodeURIComponent(project.slug)}`;

    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(description)}">`);

    // Server-render the project canonical for crawlers. The project view updates
    // this tag in place instead of appending a second canonical.
    html = html.replace("</head>", `<link rel="canonical" href="${escapeHtml(canonical)}">\n<meta property="og:url" content="${escapeHtml(canonical)}">\n</head>`);
  }

  // Preview deployments stay out of search results; production is indexable.
  if (process.env.VERCEL_ENV === "preview" && !/<meta name="robots"/i.test(html)) {
    html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex,nofollow">');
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
