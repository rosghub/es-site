import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { inspect, validate, sitemap } from "../scripts/inventory.mjs";
import { findReservedRoute } from "../scripts/page-rules.mjs";
import { home } from "../src/config/site.mjs";
const html = readFileSync("dist" + home + ".html", "utf8");
const prod = process.env.SITE_MODE === "production";
test("diagnose bad metadata, navigation, stale calls and private notes", () => {
  for (const [from, to] of [
    ["og:image:alt", "bad"],
    ['rel="canonical"', 'rel="broken"'],
    ['href="/pricing"', 'href="/bad"'],
    ["<h1", "waitlist<h1"],
    ["<h1", "source packet<h1"],
    ["<h1", "draft: true<h1"],
  ]) {
    assert.throws(
      () => inspect(home, html.replace(from, to), prod),
      /paint-estimate-app/,
    );
  }
  assert.throws(() => inspect(home, html, !prod), /indexing/);
});
test("cross-page validation and sitemap", () => {
  const page = inspect(home, html, prod);
  for (const ref of ["/lost", "/missing.png", "#absent"])
    assert.throws(
      () => validate([{ ...page, references: [ref] }], new Set()),
      /missing/,
    );
  assert.throws(() => validate([page, page], new Set()), /duplicate URL/);
  assert.throws(
    () => validate([page, { ...page, route: "/second" }], new Set()),
    /duplicate title/,
  );
  assert.ok(sitemap([page]).includes(page.canonical));
});
test("clean URLs respect app ownership", () => {
  for (const path of [
    "/Console/admin/",
    "/LOGIN.html",
    "/login/index.html",
    "/.well-known/assetlinks.json",
    "/assets/x",
    "/index.html",
    "/landing",
    "/invite/token",
  ])
    assert.ok(findReservedRoute(path), path);
  assert.equal(findReservedRoute(home), undefined);
});
test("sitemap is exactly the set of built canonical pages", () => {
  const manifest = JSON.parse(
    readFileSync(".public-docs-manifest.json", "utf8"),
  );
  const urls = manifest.pages.map((p) => ({
    canonical: "https://estimatesync.com" + p.intendedUrl,
  }));
  assert.equal(readFileSync("dist/sitemap.xml", "utf8"), sitemap(urls));
  assert.notEqual(sitemap(urls.slice(1)), sitemap(urls));
});
