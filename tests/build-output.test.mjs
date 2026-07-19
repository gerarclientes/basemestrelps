import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const routes = ["conversao-local", "premium-visual", "autoridade-confianca"];

for (const route of routes) {
  test(`${route} gera HTML semântico e protegido`, async () => {
    const html = await readFile(new URL(`../dist/${route}/index.html`, import.meta.url), "utf8");
    assert.match(html, /<h1[^>]*>/);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /id="servicos"/);
    assert.match(html, /id="faq"/);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
    assert.doesNotMatch(html, /href=["']\s*["']/i);
    assert.doesNotMatch(html, /lorem ipsum/i);
    assert.doesNotMatch(html, /href=["']javascript:/i);
  });
}

test("o modo demonstração bloqueia rastreamento", async () => {
  const robots = await readFile(new URL("../dist/robots.txt", import.meta.url), "utf8");
  assert.match(robots, /Disallow: \//);
});

test("o sitemap de demonstração não expõe URLs", async () => {
  const sitemap = await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
  assert.doesNotMatch(sitemap, /<url>/);
});
