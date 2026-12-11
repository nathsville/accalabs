import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.BASE_URL || "http://localhost:3000";

test("all routes return self-contained HTML", async () => {
  for (const route of ["/", "/work", "/about", "/pricing", "/contact", "/project?p=superbie", "/danke", "/impressum", "/datenschutz", "/agb"]) {
    const response = await fetch(`${base}${route}`);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get("content-type"), /text\/html/);
    const html = await response.text();
    assert.match(html, /<main/);
    if (route === "/danke") assert.match(html, /name="robots"[^>]*noindex/);
    else assert.doesNotMatch(html, /noindex/);
    assert.doesNotMatch(html, /<iframe/);
    assert.match(html, /src="\/site\//);
    assert.match(html, /<html lang="en"/);
    assert.match(html, /<meta name="google-site-verification" content="[^"]+">/);
    assert.match(html, /triputraaditya04@gmail.com/);
  }
});

test("project pages expose their own canonical and reject unknown projects", async () => {
  const response = await fetch(`${base}/project?p=superbie`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<link rel="canonical" href="https?:\/\/[^"]+\/project\?p=superbie">/);
  assert.match(html, /<meta property="og:url" content="https?:\/\/[^"]+\/project\?p=superbie">/);
  assert.match(html, /<title>[^<]*SuperBie/);
  assert.doesNotMatch(html, /noindex/);
  assert.equal((await fetch(`${base}/project?p=not-a-project`)).status, 404);
});

test("robots and sitemap advertise the indexable production site", async () => {
  const robots = await fetch(`${base}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type"), /text\/plain/);
  const robotsText = await robots.text();
  assert.match(robotsText, /User-Agent: \*/i);
  assert.match(robotsText, /Allow: \//);
  assert.doesNotMatch(robotsText, /^Disallow: \/$/m);
  assert.match(robotsText, /Sitemap: https?:\/\/[^\s]+\/sitemap\.xml/);

  const sitemap = await fetch(`${base}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const xml = await sitemap.text();
  assert.match(xml, /<loc>https?:\/\/[^\s]+\/project\?p=superbie<\/loc>/);
  assert.doesNotMatch(xml, /\/danke/);
  assert.doesNotMatch(xml, /\/api\//);
});

test("unknown routes return 404", async () => {
  assert.equal((await fetch(`${base}/does-not-exist`)).status, 404);
});

test("contact rejects invalid data and cross-origin requests", async () => {
  const send = (body, origin = new URL(base).origin) => fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(body),
  });
  assert.equal((await send({})).status, 400);
  assert.equal((await send({}, "https://unrelated.example")).status, 403);
  assert.equal((await send({ name: "Test", email: "test@example.com", message: "x".repeat(21000) })).status, 413);
  const spam = await send({ name: "Bot", email: "bot@example.com", website: "spam" });
  assert.equal(spam.status, 200);
  assert.deepEqual(await spam.json(), { ok: true });
});

test("canonical uses the public request host", async () => {
  const html = await (await fetch(base)).text();
  assert.ok(html.includes(`rel="canonical" href="${base}/"`));
});
