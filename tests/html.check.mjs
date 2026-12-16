import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { home, estimating, guide, origin, share } from "../src/config/site.mjs";
const production = process.env.SITE_MODE === "production";
for (const path of [home, estimating, guide])
  test("Initial HTML " + path, () => {
    const html = readFileSync("dist" + path + ".html", "utf8");
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json">([^<]+)/)[1],
    );
    assert.equal(schema.url, origin + path);
    assert.equal(schema.isPartOf["@type"], "WebSite");
    assert.equal(schema.isPartOf.url, origin + home);
    assert.equal(schema.isPartOf.publisher["@type"], "Organization");
    if (path === home) {
      const app = schema.mainEntity;
      assert.equal(app["@type"], "SoftwareApplication");
      assert.equal(app.publisher["@id"], schema.isPartOf.publisher["@id"]);
      assert.deepEqual(app.operatingSystem, ["iOS", "Android"]);
      assert.equal(app.offers.price, 0);
      assert.equal(app.offers.url, origin + "/pricing");
      assert.ok(html.split("</head>")[1].includes(app.offers.description));
    } else assert.equal(schema.mainEntity, undefined);
    assert.ok(html.includes('rel="canonical" href="' + schema.url + '"'));
    assert.ok(html.includes('property="og:url" content="' + schema.url + '"'));
    assert.ok(
      html.includes(
        'property="og:image" content="' + origin + share.path + '"',
      ),
    );
    assert.ok(existsSync("dist" + share.path));
    assert.ok(
      html.includes('name="twitter:image:alt" content="' + share.alt + '"'),
    );
    assert.equal(html.includes("noindex"), !production);
    assert.doesNotMatch(
      html,
      /googletagmanager|(?<!Join iOS )waitlist|firebase\/app|\/screenshots\//i,
    );
    assert.notEqual(html.match(/<h1[^>]*>([^<]+)/)[1], schema.name);
    assert.ok(html.includes('aria-current="page"'));
    if (path === guide) {
      assert.equal(schema.author.name, "Ryan");
      assert.equal(schema.datePublished, "2026-10-22");
      assert.match(html, /4 gallons/);
      assert.match(html, /2 gallons/);
      assert.match(html, /594 ft²/);
    } else assert.equal(schema.author, undefined);
  });
test("only the standalone preview provides a homepage redirect", () => {
  assert.equal(existsSync("dist/index.html"), false);
  if (production || process.env.SITE_MODE === "staging") return;
  const root = readFileSync(".vitepress/dist/index.html", "utf8");
  assert.ok(root.includes(`http-equiv="refresh" content="0;url=${home}"`));
  assert.ok(root.includes(`href="${home}"`));
  assert.ok(root.includes('name="robots" content="noindex"'));
  assert.ok(existsSync(`.vitepress/dist${home}.html`));
});

test("gallery is preview only", () => {
  assert.equal(
    existsSync("dist/gallery.html"),
    !production && process.env.SITE_MODE !== "staging",
  );
});

test("search titles identify distinct painter tasks independently of the story", () => {
  for (const [path, topic] of [
    [home, /paint estimate app/i],
    [estimating, /painting estimate calculator app/i],
    [home + "/projects", /painting bid app/i],
    [home + "/payments", /painting invoices/i],
    [home + "/teams", /painting teams/i],
    ["/sample-estimate", /sample painting estimate/i],
  ]) {
    const html = readFileSync("dist" + path + ".html", "utf8");
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )[1];
    assert.match(title, topic, path);
    assert.doesNotMatch(description, /\bAlex\b|Maple Street/i, path);
    if (path === estimating) assert.match(description, /painting quote app/i);
  }
});
