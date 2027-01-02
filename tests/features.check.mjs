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
const published = Object.values(features).filter((f) => f.homeLink);

test("home links to each tour once, beside the work it explains", () => {
  assert.ok(published.length > 0);
  const main = page(home).split("<main")[1].split("</main>")[0];
  const steps = main.split('id="app-features"')[1].split("</section>")[0];
  const pricing = main.split('id="estimating-app"')[1].split("</section>")[0];
  assert.match(steps, /href="\/paint-estimate-app\/estimating"/);
  assert.ok(pricing.includes('href="' + features.calculations.href + '"'));

  const links = [...main.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
  for (const { href, homeLink } of published) {
    assert.ok(existsSync("dist" + href + ".html"), href);
    const matches = links.filter(([, url]) => url === href);
    assert.equal(matches.length, 1, href);
    assert.ok(!steps.includes(matches[0][0]), href);
    assert.ok(decode(matches[0][2]).includes(homeLink), homeLink);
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
    assert.ok(main.includes('href="' + home + '#app-features"'));
    assert.ok(main.includes('href="' + home + '"'));
    for (const other of Object.values(features))
      if (other.label !== label)
        assert.ok(main.includes('href="' + other.href + '"'), other.label);
    if (process.env.SITE_MODE === "production" || href === features.quick.href)
      assert.ok(!html.includes('id="review-notes"'));
  });

test(
  "the preview gallery demonstrates optional review notes",
  {
    skip: ["staging", "production"].includes(process.env.SITE_MODE),
  },
  () => {
    assert.ok(page("/gallery").includes('id="review-notes"'));
  },
);

for (const { href } of published) {
  test("tour chapters and full-size screenshots on " + href, () => {
    const html = page(href);
    const chapters = [
      ...html.matchAll(
        /<section class="chapter(?: faq)?" id="([^"]+)".*?<h2[^>]*>([^<]+)<\/h2>/g,
      ),
    ];
    assert.ok(chapters.length >= 2);
    const ids = chapters.map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(ids.at(-1), "faq");
    assert.match(html, /aria-controls="chapters"/);
    assert.match(html, /<dialog aria-label="App screenshots"/);
    const opening = html.split('class="chapter"')[1].split("</section>")[0];
    assert.match(opening, /class="plate"/);
    const pins = [...opening.matchAll(/class="pin"[^>]*>([A-Z])</g)].map(
      (m) => m[1],
    );
    assert.ok(pins.length >= 2);
    assert.deepEqual(
      pins,
      [...opening.matchAll(/<h3><b[^>]*>([A-Z])</g)].map((m) => m[1]),
    );
    const zooms = [
      ...html.matchAll(/class="zoom" href="([^"]+)"[^>]*><img src="([^"]+)"/g),
    ];
    assert.equal(zooms.length, html.match(/<img src="\/captures\//g).length);
    for (const [, full, src] of zooms) assert.equal(full, src);
  });

  test("native on-demand demos on " + href, () => {
    for (const [video] of page(href).matchAll(/<video\b[^>]*>/g)) {
      const file = video.match(/ src="([^"]+\.mp4)"/)[1];
      assert.doesNotMatch(video, /\bautoplay\b/, file);
      assert.match(video, /\bcontrols\b/, file);
      assert.match(video, /preload="none"/, file);
      assert.match(video, /\smuted\b/, file);
      assert.match(video, /\splaysinline\b/, file);
      assert.match(video, /width="\d+" height="\d+"/, file);
      assert.ok(video.match(/aria-label="([^"]+)"/)[1].length > 40, file);
      const poster = video.match(/poster="([^"]+\.jpg)"/)[1];
      for (const asset of [file, poster])
        assert.ok(existsSync("dist" + asset), asset);
    }
  });
}

test("every published clip and poster is used on a feature page", () => {
  const used = published.map(({ href }) => page(href)).join("");
  for (const file of readdirSync("public/video"))
    assert.ok(used.includes("/video/" + file), file);
});

for (const { href } of published)
  test(
    "feature page " + href + " uses the shared frame and store actions",
    () => {
      const html = page(href);
      assert.equal(html.match(/id="download"/g).length, 1);
      assert.equal(html.match(/class="stores"/g).length, 1);
      assert.equal(
        html.match(/id="ios-signup"/g)?.length ?? 0,
        iosAvailable ? 0 : 1,
      );
      assert.ok(decode(html).includes(tryApp()));
      assert.doesNotMatch(html, /TestFlight/i);
      assert.doesNotMatch(html, /<!--\s*\[?(?:VERIFY|OWNER)/);
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
        assert.ok(html.includes('id="' + id + '"'), id);
    },
  );

test("line item page matches the app's painting and repair methods", () => {
  const html = page(features.calculations.href);
  const section = (id) =>
    html.split('id="' + id + '"')[1].split("</section>")[0];
  const methods = section("pricing-methods");
  assert.match(
    methods,
    /Walls and ceilings<\/th>\s*<td[^>]*>Area per hour or Price per sq ft/,
  );
  assert.match(
    methods,
    /Any painting item<\/th>\s*<td[^>]*>Flat rate or Time and materials/,
  );
  // The five-type menu belongs to repairs, so it can't illustrate painting.
  assert.ok(!methods.includes(captures.demoRepairItemTypes.src));
  assert.match(captures.demoRepairItemTypes.alt, /Add Repair Item/);
  const repair = html
    .split(captures.demoRepairItemTypes.src)
    .at(-1)
    .split("</figure>")[0];
  assert.match(decode(repair), /Repairs have their own list/);

  // 2 × (12 + 14) × 8 = 416 ft², at 175 ft² per hour and at $1.25 per ft².
  const bedroom = decode(section("bedroom"));
  for (const figure of ["416 ft²", "2.4 hours", "4.8 hours"])
    assert.ok(bedroom.includes(figure), figure);
  assert.equal(bedroom.match(/\$520/g).length, 2);

  const rounding = decode(section("round-gallons"));
  assert.match(rounding, /Auto.*6\.75 gallons.*charges for 7/);
  assert.match(rounding, /Manual.*without rounding/);
  assert.doesNotMatch(decode(html), /repair and prep items can.t be marked/i);
});

test("both walkthroughs have cues and the original deep links", () => {
  for (const [href, seconds, ids, clips] of [
    [
      features.quick.href,
      [0, 7, 13],
      ["walkthrough", "defaults", "how-it-works"],
      1,
    ],
    [
      features.calculations.href,
      [0, 2, 7],
      [
        "bedroom",
        "catalog",
        "pricing-methods",
        "prep",
        "round-gallons",
        "how-it-works",
        "room-not-included",
        "line-item-not-included",
        "scope-notes",
      ],
      5,
    ],
  ]) {
    const html = page(href);
    assert.deepEqual(
      [...html.matchAll(/data-sec="(\d+)"/g)].map((m) => Number(m[1])),
      seconds,
    );
    assert.equal(html.match(/<video\b/g).length, clips);
    for (const id of ids) assert.ok(html.includes('id="' + id + '"'), id);
  }
  const walkthrough = page(features.quick.href)
    .split('id="walkthrough"')[1]
    .split("</section>")[0];
  assert.match(walkthrough, /First pass/);
  assert.match(walkthrough, /Second pass/);
  assert.equal(walkthrough.match(/<svg\b/g).length, 2);
});
