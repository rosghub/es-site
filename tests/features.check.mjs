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
    assert.equal(
      html.includes('id="review-notes"'),
      process.env.SITE_MODE !== "production",
    );
  });
