import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
test("sample is readable without scripts and separates recipient details", () => {
  const html = readFileSync("dist/sample-estimate.html", "utf8");
  const views = html
    .split(/<section id="(?:estimate|proposal|work-order)">/)
    .slice(1)
    .map((x) => x.split("</section>")[0].replace(/<!--.*?-->/g, ""));
  assert.equal(views.length, 3);
  for (const view of views) {
    for (const term of [
      "Alex Rivera",
      "Living room",
      "Dining room ceiling",
      "Not Included",
      "Primary bedroom",
      "Hallway",
    ])
      assert.ok(view.includes(term), term);
    assert.doesNotMatch(view, /<(?:a |form|button)/);
  }
  assert.match(views[0], /20% gross margin/);
  for (const v of views.slice(1))
    assert.doesNotMatch(v, /margin|profit|markup|\$40|materials/i);
  assert.match(views[1], /\$3,000/);
  assert.doesNotMatch(views[2], /\$/);
  assert.match(views[2], /4 gallons/);
});
