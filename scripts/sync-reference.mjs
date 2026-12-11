/**
 * Vendor the explicitly requested public reference, without executing its code.
 * Only known HTML pages and same-origin /assets/ dependencies are fetched.
 * Do not run this against a different site without reviewing its asset rights.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const origin = "https://sbwebdesign.ch";
const pages = ["index", "work", "about", "pricing", "contact", "project", "danke", "impressum", "datenschutz", "agb"];
const pending = new Set();
const downloaded = new Set();
const manifest = [];
const failures = [];

function discover(text, source) {
  // Root-absolute assets, including paths stored in the project data module.
  for (const match of text.matchAll(/(?:["'`(\s=])((?:\/|\.\/)?assets\/[a-zA-Z0-9_./-]+\.[a-zA-Z0-9]+)(?:["'`)\s?#]|$)/g)) {
    enqueue(new URL(match[1].startsWith("/") ? match[1] : `/${match[1].replace(/^\.\//, "")}`, origin));
  }
  // JS imports, dynamic imports, module-preload dependencies, and CSS url().
  for (const match of text.matchAll(/["'`(]((?:\.\/|\.\.\/)[a-zA-Z0-9_./-]+\.(?:js|css|woff2?|png|jpe?g|webp|avif|svg|ico|mp4|webm|glb|gltf|bin))(?:["'`)])/g)) {
    enqueue(new URL(match[1], source));
  }
}

function enqueue(url) {
  if (url.origin !== origin || !url.pathname.startsWith("/assets/")) return;
  if (!downloaded.has(url.pathname)) pending.add(url.pathname);
}

async function download(url, destination) {
  const response = await fetch(url, { signal: AbortSignal.timeout(45000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
  manifest.push({
    source: url,
    file: destination.replaceAll("\\", "/"),
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
  });
  return bytes;
}

for (const page of pages) {
  const url = `${origin}/${page === "index" ? "" : page === "project" ? "project?p=ac-rent-ag" : page}`;
  const bytes = await download(url, `reference/pages/${page}.html`);
  discover(bytes.toString("utf8"), url);
  console.log(`Page: ${page}`);
}

while (pending.size) {
  const batch = [...pending].slice(0, 6);
  for (const item of batch) {
    pending.delete(item);
    downloaded.add(item);
  }
  await Promise.all(batch.map(async (asset) => {
    try {
      const bytes = await download(`${origin}${asset}`, `public${asset}`);
      if (/\.(?:js|css|svg)$/.test(asset)) discover(bytes.toString("utf8"), `${origin}${asset}`);
      console.log(`Asset: ${asset}`);
    } catch (error) {
      failures.push(String(error));
    }
  }));
}

// Social sharing preview is not an /assets/ dependency.
await download(`${origin}/og.jpg`, "public/og.jpg");
await mkdir("reference", { recursive: true });
await writeFile("reference/manifest.json", JSON.stringify({
  source: origin,
  capturedAt: new Date().toISOString(),
  note: "Public shipped frontend. Original copyrights and third-party licenses remain applicable. Not original editable source.",
  files: manifest.sort((a, b) => a.file.localeCompare(b.file)),
  failures,
}, null, 2) + "\n");

console.log(`Downloaded ${manifest.length} files; ${failures.length} failures.`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
