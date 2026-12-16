import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
const page = (route) => readFileSync("dist/" + route + ".html", "utf8");
test("article tools and stable help entry points", () => {
  const price = page("paint-estimate-app/how-to-price-a-painting-job");
  assert.match(price, /25% markup/);
  assert.match(price, /20% margin/);
  assert.match(price, /2026-12-09/);
  assert.match(
    page("paint-estimate-app/painting-estimate-spreadsheet"),
    /ROUNDUP/,
  );
  const integrations = page("docs/guide/integrations");
  for (const key of [
    "outbound-webhooks",
    "import-a-contact",
    "mark-a-project-sold",
  ])
    assert.ok(integrations.includes('id="' + key + '"'));
});
test("every route uses the original wordmark, no legacy screenshots", () => {
  for (const file of readdirSync("dist", { recursive: true }).filter((f) =>
    /\.(html|css)$/.test(f),
  )) {
    const html = readFileSync("dist/" + file, "utf8");
    assert.doesNotMatch(html, /\/screenshots\/|invoice-laptop|\/banners\//);
    if (file.endsWith(".html"))
      assert.equal(html.match(/src="\/estimatesync.png"/g)?.length, 2, file);
  }
});
