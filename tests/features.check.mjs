import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { features } from "../src/config/features.mjs";
import { home, origin } from "../src/config/site.mjs";
import { captures } from "../src/config/captures.mjs";
import { iosAvailable, tryApp } from "../src/config/stores.mjs";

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

// Every clip on a feature page, with the markup PhoneDemo gives it.
const demos = (href) =>
  page(href)
    .split(/<figure\b/)
    .filter((figure) => figure.includes("data-demo-play"))
    .map((figure) => figure.split("</figure>")[0]);

for (const { href } of published)
  test("demo clips on " + href + " wait for playback and stay accessible", () => {
    const figures = demos(href);
    if (href.endsWith("/estimate-checks")) assert.equal(figures.length, 0);
    else assert.ok(figures.length > 0);
    const ids = new Set();
    for (const figure of figures) {
      const video = figure.match(/<video\b[^>]*\bdata-demo\b[^>]*>/)[0];
      const file = video.match(/data-src="([^"]+\.mp4)"/)[1];
      assert.doesNotMatch(video, /\s(?:src=|autoplay\b)/, file);
      assert.match(video, /preload="none"/, file);
      assert.match(video, /\smuted\b/, file);
      assert.match(video, /\splaysinline\b/, file);
      assert.match(video, /width="\d+" height="\d+"/, file);
      assert.ok(video.match(/aria-label="([^"]+)"/)[1].length > 40, file);
      const poster = video.match(/poster="([^"]+)"/)[1];
      for (const asset of [file, poster])
        assert.ok(existsSync("dist" + asset), asset);

      const button = figure.match(/<button\b[^>]*data-demo-play[^>]*>/)[0];
      const id = button.match(/aria-describedby="([^"]+)"/)[1];
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.ok(figure.includes('id="' + id + '"'), id);

      const fallback = figure.match(/<noscript>\s*(<video\b[^>]*>)/)[1];
      assert.match(fallback, /\scontrols\b/, file);
      assert.doesNotMatch(fallback, /\sautoplay\b/, file);
      assert.ok(fallback.includes('src="' + file + '"'), file);
    }
  });

test("every published clip and poster is used on a feature page", () => {
  const used = published.map(({ href }) => page(href)).join("");
  for (const file of readdirSync("public/video"))
    assert.ok(used.includes("/video/" + file), file);
});

for (const { href } of published)
  test("feature page " + href + " uses the shared frame and store actions", () => {
    const html = page(href);
    assert.equal(html.match(/id="download"/g).length, 1);
    assert.equal(html.match(/class="stores"/g).length, 1);
    assert.equal(html.match(/id="how-it-works"/g).length, 1);
    assert.equal(html.match(/id="ios-signup"/g)?.length ?? 0, iosAvailable ? 0 : 1);
    assert.ok(decode(html).includes(tryApp()));
    assert.doesNotMatch(html, /TestFlight/i);
    assert.doesNotMatch(html, /<!--\s*\[?(?:VERIFY|OWNER)/);
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
      assert.ok(html.includes('id="' + id + '"'), id);
  });

test("line item page matches the app's painting and repair methods", () => {
  const html = page(features.calculations.href);
  const section = (id) => html.split('id="' + id + '"')[1].split("</section>")[0];
  const methods = section("pricing-methods");
  assert.match(decode(methods), /Walls and ceilings: Area per hour or Price per sq ft/);
  assert.match(decode(methods), /Any painting item: Flat rate or Time and materials/);
  // The five-type menu belongs to repairs, so it can't illustrate painting.
  assert.ok(!methods.includes(captures.demoRepairItemTypes.src));
  assert.match(captures.demoRepairItemTypes.alt, /Add Repair Item/);
  const repair = html.split(captures.demoRepairItemTypes.src).at(-1).split("</figure>")[0];
  assert.match(decode(repair), /Repairs have their own list/);

  // 2 × (12 + 14) × 8 = 416 ft², at 175 ft² per hour and at $1.25 per ft².
  const bedroom = decode(section("bedroom"));
  for (const figure of ["416 ft²", "2.4 hours", "4.8 hours"])
    assert.ok(bedroom.includes(figure), figure);
  assert.equal(bedroom.match(/\$520/g).length, 2);

  const rounding = decode(section("round-gallons"));
  assert.match(rounding, /Auto.*6\.75 gallons.*charges for 7/);
  assert.match(rounding, /Manual and uses your number without rounding/);
  assert.doesNotMatch(decode(html), /repair and prep items can.t be marked/i);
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
