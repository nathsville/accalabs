import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { load } from "cheerio";
import ts from "typescript";
import { profile, projects, plans } from "../content/profile.mjs";

test("profile and every live project have the supplied identity and local previews", async () => {
  assert.equal(profile.name, "Tri Putra Aditya");
  assert.equal(profile.shortName, "Aditya");
  assert.equal(profile.brand, "accalabs");
  assert.equal(projects.length, 10);
  assert.equal(new Set(projects.map(p => p.slug)).size, 10);
  for (const project of projects) {
    assert.equal(new URL(project.url).protocol, "https:");
    await access(new URL(`../public${project.image}`, import.meta.url));
    for (const image of project.gallery) await access(new URL(`../public${image}`, import.meta.url));
    assert.equal(project.year, "Live");
  }
});

test("all generated pages use English and the personal brand", async () => {
  for (const file of await readdir(new URL("../content/pages/", import.meta.url))) {
    const html = await readFile(new URL(`../content/pages/${file}`, import.meta.url), "utf8");
    const $ = load(html);
    assert.equal($("html").attr("lang"), "en", file);
    assert.match($("title").text(), /accalabs/);
    assert.equal($(".bar__logo").text(), "accalabs");
    assert.equal($('[data-bind="email"]').first().text(), profile.email);
    assert.doesNotMatch($(".bar, .menu, main, .foot").text(), /\b(?:Nico|Julius|Basel|Schweiz|Bluenaut|AC-Rent)\b/);
    assert.equal($('script[src^="/assets/"]').length, 0);
  }
});

test("generated pages leave no German source note or UI text behind", async () => {
  for (const file of await readdir(new URL("../content/pages/", import.meta.url))) {
    const html = await readFile(new URL(`../content/pages/${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(html, /Hallo du|Quelltext|Schreib uns|Menü öffnen|Zum Inhalt|Nach oben|[äöüÄÖÜß]/, file);
  }
  const index = await readFile(new URL("../content/pages/index.html", import.meta.url), "utf8");
  assert.match(index, /Hello, source reader/);
});

test("about page does not render someone else's portrait", async () => {
  const html = await readFile(new URL("../content/pages/about.html", import.meta.url), "utf8");
  const $ = load(html);
  assert.equal($(".who__cloud").length, 0);
  assert.equal($(".who__name").length, 1);
  assert.equal($(".lift__img").first().attr("src"), "/brand/identity.svg");
});

test("adapted JavaScript remains syntactically valid", async () => {
  const files = await readdir(new URL("../public/site/", import.meta.url));
  for (const file of files) {
    if (!file.endsWith(".js")) continue;
    const source = await readFile(new URL(`../public/site/${file}`, import.meta.url), "utf8");
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    assert.equal(ast.parseDiagnostics.length, 0, file);
  }
  const projectFile = files.find(file => /^project-.*\.js$/.test(file));
  assert.ok(projectFile, "project module was generated");
  const project = await readFile(new URL(`../public/site/${projectFile}`, import.meta.url), "utf8");
  assert.match(project, /querySelector\('link\[rel="canonical"\]'\)/);
  assert.match(project, /if \(!S\) \{/);
  assert.doesNotMatch(project, /\["og:url", y\]/);
  assert.doesNotMatch(project, /eine Website|Ohne Baukasten|mit Liebe zum Detail/);
});

test("prices are scoped rupiah offers, not inherited Swiss prices", () => {
  assert.deepEqual(plans.map(plan => plan.price[0]), [350000, 750000, 1500000]);
  assert.ok(plans.every(plan => plan.scope.length > 0));
});
