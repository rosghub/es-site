import { parse } from "parse5";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { home, origin, direct, groups, support } from "../src/config/site.mjs";
import { findReservedRoute, parseMarkdownDocument } from "./page-rules.mjs";

const app = /^\/(?:console(?:\/|$)|login$|privacy$|delete-account$)/;
const links = [...Object.values(groups).flat(), ...direct, ...support];
const text = (node) => node.value ?? node.childNodes?.map(text).join("") ?? "";
function elements(node, all = []) {
  if (node.tagName)
    all.push({
      tag: node.tagName,
      ...Object.fromEntries(node.attrs.map((a) => [a.name, a.value])),
      node,
    });
  for (const child of node.childNodes ?? []) elements(child, all);
  return all;
}

export function inspect(route, html, production) {
  const fail = (why) => {
    throw Error(route + " — " + why);
  };
  const nodes = elements(parse(html));
  function one(test, label) {
    const found = nodes.filter(test);
    if (found.length !== 1) fail("expected one " + label);
    return found[0];
  }
  const meta = (name) =>
    one(
      (n) => n.tag === "meta" && (n.property === name || n.name === name),
      name,
    ).content;
  const title = text(one((n) => n.tag === "title", "title").node).trim();
  const headline = text(one((n) => n.tag === "h1", "headline").node).trim();
  const canonical = one((n) => n.rel === "canonical", "canonical").href;
  if (canonical !== origin + route || meta("og:url") !== canonical)
    fail("canonical URL mismatch");
  const image = meta("og:image");
  if (
    !title ||
    !headline ||
    !meta("description") ||
    meta("og:description") !== meta("description") ||
    meta("twitter:description") !== meta("description") ||
    !meta("og:title") ||
    meta("og:title") !== meta("twitter:title") ||
    !image?.startsWith(origin + "/") ||
    meta("twitter:image") !== image ||
    !meta("og:image:alt") ||
    meta("twitter:image:alt") !== meta("og:image:alt")
  )
    fail("invalid metadata");
  const schema = JSON.parse(
    text(one((n) => n.type === "application/ld+json", "structured data").node),
  );
  if (
    schema.url !== canonical ||
    schema.image !== image ||
    schema.description !== meta("description") ||
    schema.name !== title
  )
    fail("structured data mismatch");
  if (meta("og:type") === "article") {
    if (
      schema["@type"] !== "Article" ||
      !schema.author?.name ||
      meta("article:author") !== schema.author.name ||
      !schema.datePublished ||
      meta("article:published_time") !== schema.datePublished
    )
      fail("article metadata");
  } else if (
    meta("og:type") !== "website" ||
    schema.author ||
    nodes.some((n) => n.property?.startsWith("article:"))
  )
    fail("unexpected article metadata");
  const blocked = nodes.some(
    (n) => n.name === "robots" && /noindex/i.test(n.content),
  );
  if (blocked === production) fail("wrong indexing mode");
  if (
    /(?<!Join iOS )waitlist|request (?:an? )?(?:beta |early access )?invite|join the beta|googletagmanager/i.test(
      html,
    )
  )
    fail("obsolete acquisition or tracking");
  if (
    /\.ai\/|source packet|source file|generated draft|draft:\s*true|review status|\/screenshots\//i.test(
      html,
    )
  )
    fail("draft, screenshot or private material");
  const header = elements(one((n) => n.tag === "header", "header").node);
  const footer = elements(one((n) => n.tag === "footer", "footer").node);
  for (const [label, href] of links) {
    if (!footer.some((n) => n.href === href)) fail("footer missing " + label);
    if (
      (!support.some((pair) => pair[0] === label) ||
        label === "Open Console") &&
      !header.some((n) => n.href === href)
    )
      fail("navigation missing " + label);
  }
  if (
    !header.some((n) => n.href === home) ||
    !header.some((n) => n.href === "#download")
  )
    fail("missing navigation action");
  const ids = nodes.map((n) => n.id).filter(Boolean);
  if (new Set(ids).size !== ids.length) fail("duplicate fragment");
  const references = nodes
    .flatMap((n) => [n.href, n.src, n["component-url"], n["renderer-url"]])
    .filter(Boolean);
  return {
    route,
    title,
    headline,
    canonical,
    ids,
    references: [image, ...references],
  };
}

export function validate(records, assets) {
  const routes = new Set(),
    titles = new Set();
  for (const page of records) {
    const key = page.route.toLowerCase();
    if (routes.has(key)) throw Error(page.route + " duplicate URL");
    if (titles.has(page.title)) throw Error(page.route + " duplicate title");
    routes.add(key);
    titles.add(page.title);
  }
  for (const page of records)
    for (const ref of page.references) {
      const u = new URL(ref, page.canonical);
      if (u.origin !== origin || app.test(u.pathname)) continue;
      const target = records.find((r) => r.route === u.pathname);
      const draft = [
        home + "/estimate-checks",
        home + "/crm-workspace-integration",
        home + "/estimates-invoices",
        home + "/payment-requests",
      ].includes(u.pathname);
      if (!target && !assets.has(u.pathname) && !draft)
        throw Error(page.route + " missing link or asset " + ref);
      if (
        target &&
        u.hash &&
        !target.ids.includes(decodeURIComponent(u.hash.slice(1)))
      )
        throw Error(page.route + " missing fragment " + ref);
    }
}
export function sitemap(records) {
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    records
      .map((p) => "  <url><loc>" + p.canonical + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n"
  );
}
export function inventory(mode, write = false) {
  const files = readdirSync("dist", { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => resolve(f.parentPath, f.name).slice(resolve("dist").length))
    .sort();
  const records = [],
    assets = new Set();
  for (const file of files) {
    const route = file.replace(/\.html$/i, "");
    const reserved = findReservedRoute(route);
    if (reserved) throw Error(file + " conflicts with " + reserved.owner);
    if (!file.endsWith(".html")) {
      assets.add(file);
      continue;
    }
    if (file === "/gallery.html") {
      if (mode !== "preview") throw Error("gallery is preview only");
      continue;
    }
    if (
      !/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route) ||
      route.endsWith("/index")
    )
      throw Error(file + " invalid clean URL");
    records.push(
      inspect(
        route,
        readFileSync("dist" + file, "utf8"),
        mode === "production",
      ),
    );
  }
  validate(records, assets);
  const xml = sitemap(records);
  const pages = records.map(({ route, headline, ids }) => {
    const data = route.startsWith("/docs/")
      ? parseMarkdownDocument(readFileSync("." + route + ".md", "utf8"))
          .frontmatter
      : {};
    if (data.draft || data["publish status"] === "draft")
      throw Error(route + " draft published");
    return {
      intendedUrl: route,
      title: headline,
      fragments: ids,
    };
  });
  const manifest =
    JSON.stringify(
      { mode, pages, assets: [...assets].filter((a) => a !== "/sitemap.xml") },
      null,
      2,
    ) + "\n";
  if (write) {
    writeFileSync("dist/sitemap.xml", xml);
    writeFileSync(".public-docs-manifest.json", manifest);
  }
  if (
    !existsSync("dist/sitemap.xml") ||
    readFileSync("dist/sitemap.xml", "utf8") !== xml
  )
    throw Error("sitemap.xml missing or inconsistent");
  if (readFileSync(".public-docs-manifest.json", "utf8") !== manifest)
    throw Error("stale site inventory");
  console.log("Validated " + pages.length + " pages in " + mode);
}
if (process.argv[1] === fileURLToPath(import.meta.url))
  inventory(
    process.env.SITE_MODE || "preview",
    process.argv.includes("--write"),
  );
