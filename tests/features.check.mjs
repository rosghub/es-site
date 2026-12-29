import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { features } from "../src/config/features.mjs";
import { home, origin } from "../src/config/site.mjs";

const page = (route) => readFileSync("dist" + route + ".html", "utf8");
const decode = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replace(/\s+/g, " ")
    .trim();
const published = Object.values(features).filter((f) => f.summary);

test("home lists each finished feature page", () => {
  assert.ok(published.length > 0);
  const list = page(home).split('id="app-features"')[1].split("</section>")[0];
  for (const { label, href, summary } of published) {
    assert.ok(existsSync("dist" + href + ".html"), href);
    assert.ok(list.includes('href="' + href + '"'), href);
    assert.ok(decode(list).includes(label), label);
    assert.ok(decode(list).includes(summary), href);
  }
});

for (const { label, href } of published)
  test("feature page " + href, () => {
    const html = page(href);
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json">([^<]+)/)[1],
    );
    assert.deepEqual(schema["@type"], ["WebPage", "FAQPage"]);
    assert.deepEqual(
      schema.breadcrumb.itemListElement.map((item) => item.item),
      [origin + home, origin + href],
    );
    assert.equal(schema.breadcrumb.itemListElement[1].name, label);

    const faq = html.split('id="faq"')[1].split("</section>")[0];
    const visible = [
      ...faq.matchAll(/<summary[^>]*>(.*?)<\/summary>\s*<p[^>]*>(.*?)<\/p>/gs),
    ].map(([, question, answer]) => [decode(question), decode(answer)]);
    assert.ok(visible.length > 0);
    assert.deepEqual(
      schema.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      visible,
    );

    const main = html.split("<main")[1].split("</main>")[0];
    assert.ok(main.split('href="' + home + '"').length > 2, "links to home");
    for (const other of Object.values(features))
      if (other.label !== label)
        assert.ok(main.includes('href="' + other.href + '"'), other.label);
    if (process.env.SITE_MODE === "production" || href === features.quick.href)
      assert.ok(!html.includes('id="review-notes"'));
  });

test("the preview gallery demonstrates optional review notes", {
  skip: ["staging", "production"].includes(process.env.SITE_MODE),
}, () => {
  assert.ok(page("/gallery").includes('id="review-notes"'));
});

test("the room demo waits for playback and offers native controls without JS", () => {
  const html = page(features.quick.href);
  const video = html.match(/<video\b[^>]*\bdata-demo\b[^>]*>/)[0];
  assert.match(video, /data-src="[^"]+\.mp4"/);
  assert.doesNotMatch(video, /\s(?:src=|autoplay\b)/);
  assert.match(video, /preload="none"/);
  const fallback = html.match(/<noscript>\s*(<video\b[^>]*>)/)[1];
  assert.match(fallback, /\scontrols\b/);
  assert.doesNotMatch(fallback, /\sautoplay\b/);
  const file = video.match(/data-src="([^"]+)"/)[1];
  assert.ok(fallback.includes('src="' + file + '"'));
  assert.ok(existsSync("dist" + file));
});

test("Quick Estimates pairs the demo with three benefits, then shows both passes", () => {
  const sections = page(features.quick.href).split("</section>");
  const index = sections.findIndex((section) => section.includes("data-demo-play"));
  assert.ok(index >= 0);
  const demo = sections[index];
  assert.equal(demo.match(/<h3\b/g)?.length, 3);
  assert.ok(demo.indexOf("<video") < demo.indexOf("<h3"));
  const walkthrough = sections[index + 1];
  assert.match(walkthrough, /On the first pass/);
  assert.match(walkthrough, /On the second pass/);
  assert.equal(walkthrough.match(/<svg\b/g)?.length, 2);
});
