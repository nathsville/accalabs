import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const manifest = JSON.parse(await readFile(new URL("../reference/manifest.json", import.meta.url), "utf8"));

test("every captured file matches its source checksum", async () => {
  assert.equal(manifest.failures.length, 0);
  assert.ok(manifest.files.length >= 100);
  for (const file of manifest.files) {
    const bytes = await readFile(new URL(`../${file.file}`, import.meta.url));
    assert.equal(bytes.length, file.bytes, file.file);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), file.sha256, file.file);
  }
});

test("all ten page templates are captured", () => {
  const pages = manifest.files.filter(file => file.file.endsWith(".html"));
  assert.equal(pages.length, 10);
  assert.ok(pages.some(page => page.file.endsWith("/project.html")));
});

test("signature WebGL and animation modules are available locally", () => {
  for (const name of ["HeroLiquid-", "FluidCursor-", "FluidField-", "CodeHands-", "ParticlePortraits-", "three.module-"]) {
    assert.ok(manifest.files.some(file => file.file.includes(name)), name);
  }
});
