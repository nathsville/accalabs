import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { theme, applyPalette, applyShaderPalette } from "../content/theme.mjs";

function luminance(hex) {
  const channels = [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + .05) / (values[1] + .05);
}

test("Tinta Lontara reading and control colors have sufficient contrast", () => {
  for (const [a, b] of [[theme.ink, theme.paper], [theme.brand, theme.paper], [theme.inkMuted, theme.paper], [theme.gold, theme.ink]]) {
    assert.ok(contrast(a, b) >= 4.5, `${a} / ${b}`);
  }
});

test("palette replacement preserves alpha and unrelated colors", () => {
  assert.equal(applyPalette("#3a1fff #ff5b2e #f3f0e7db #ffffff"), "#173d32 #b38c3c #f4f0e6db #ffffff");
});

test("hero and footer shader colors use the correct backgrounds", () => {
  const snippet = "blue:srgb(3809279),hot:srgb(16735022),paper:srgb(15986919)";
  const hero = applyShaderPalette(snippet, "HeroLiquid-example.js");
  const footer = applyShaderPalette(snippet, "CodeHands-example.js");
  assert.ok(hero.includes(`blue:srgb(${Number.parseInt(theme.brand.slice(1), 16)})`));
  assert.ok(footer.includes(`blue:srgb(${Number.parseInt(theme.gold.slice(1), 16)})`));
});

test("generated CSS and signature shaders do not retain the old brand colors", async () => {
  for (const file of ["site-DHezAWGE.css", "index-wfjLeD_c.js", "HeroLiquid-Cq-L_oGu.js", "CodeHands-DLleNyrP.js", "FluidField-OUYC5U1F.js"]) {
    const source = await readFile(new URL(`../public/site/${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /#3a1fff|#ff5b2e|#f3f0e7|\b3809279\b|\b16735022\b|\b15986919\b|0x3a1fff/i, file);
  }
});

test("About page explains the chosen brand name without invented script glyphs", async () => {
  const html = await readFile(new URL("../content/pages/about.html", import.meta.url), "utf8");
  assert.match(html, /Acca means knowledge in Bugis/);
  assert.match(html, /Knowledge, put into practice/);
  assert.doesNotMatch(html, /[\u1a00-\u1a1f]/u);
});
