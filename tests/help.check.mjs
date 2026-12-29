import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { parseMarkdownDocument } from "../scripts/page-rules.mjs";
import { helpText } from "../src/config/help.mjs";
const text = readFileSync("dist/docs/help.txt", "utf8");
const blocks = (from) =>
  [
    ...from.matchAll(
      /^<page url="([^"]*)" title="([^"]*)">\n([\s\S]*?)\n<\/page>$/gm,
    ),
  ].map(([, url, title, body]) => ({ url, title, body }));
test("help text has every published page and nothing else", () => {
  assert.ok(text.startsWith("# EstimateSync Help Center\n"));
  const pages = readdirSync("docs", { recursive: true })
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { frontmatter, body } = parseMarkdownDocument(
        readFileSync("docs/" + f, "utf8"),
      );
      return {
        draft: frontmatter.draft,
        url: "/docs/" + f.replaceAll("\\", "/").replace(/\.md$/, ""),
        title: frontmatter.title.replaceAll('"', "&quot;"),
        body: body.trim(),
      };
    })
    .filter((page) => !page.draft)
    .map(({ url, title, body }) => ({ url, title, body }))
    .sort((a, b) => a.url.localeCompare(b.url));
  assert.ok(pages.length > 0);
  assert.deepEqual(blocks(text), pages);
  assert.equal(text.split("<page ").length - 1, pages.length);
  const built = readdirSync("dist/docs", { recursive: true })
    .filter((f) => f.endsWith(".html"))
    .map((f) => "/docs/" + f.replaceAll("\\", "/").replace(/\.html$/, ""));
  assert.deepEqual(
    pages.map((page) => page.url),
    built.sort((a, b) => a.localeCompare(b)),
  );
});
test("help text leaves out drafts and escapes titles", () => {
  const entries = [
    { id: "guide/b", data: { title: "B" }, body: "Second.\n" },
    { id: "guide/new", data: { title: "New", draft: true }, body: "Secret." },
    { id: "guide/a", data: { title: 'The "A" page' }, body: "\nFirst." },
  ];
  assert.equal(
    helpText(entries),
    `# EstimateSync Help Center

<page url="/docs/guide/a" title="The &quot;A&quot; page">
First.
</page>

<page url="/docs/guide/b" title="B">
Second.
</page>
`,
  );
});
// The support assistant sends the whole file with every question. Past this
// size, reconsider that approach before raising the limit.
test("help text stays small enough to send in full", () => {
  assert.ok(text.length < 400_000, text.length + " characters");
});
