import { defineConfig, type HeadConfig } from "vitepress";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { addGoogleTagToHead } from "./google-tag-manager";

// The guide pages, listed in the header's Guides menu and the guide sidebar.
const guideLinks = [
  { text: "Account and Team Access", link: "/docs/guide/account-team-access" },
  { text: "Projects, Estimates, and Invoices", link: "/docs/guide/projects-estimates-invoices" },
  { text: "Project Editor", link: "/docs/guide/project-editor" },
  { text: "Contacts and Appointments", link: "/docs/guide/contacts-appointments" },
  { text: "Account Settings", link: "/docs/guide/account-settings" },
  { text: "Integrations", link: "/docs/guide/integrations" },
];

const siteUrl = "https://estimatesync.com";
const defaultShareImage = "/banners/estimating-banner.png";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "../..");
const supportAssistantPath = path.join(
  projectRoot,
  "src/components/support/DocsSupportAssistantRoot.tsx"
);
// This folder also builds on its own from the es-site repo, which has no React
// app. Those builds are previews, so they skip the Google tag, ask search
// engines not to index them, and render no support assistant.
const isStandalone = !fs.existsSync(supportAssistantPath);
const docsEnvMode = process.env.PQP_DOCS_ENV;
const docsEnv = docsEnvMode ? loadEnv(docsEnvMode, projectRoot, "VITE_") : {};
// Only production builds report. Staging builds set PQP_DOCS_ENV, and `npm run
// dev` serves a docs build, so it sets PQP_DOCS_SKIP_GOOGLE_TAG.
const loadsGoogleTag =
  !isStandalone &&
  !docsEnvMode && !process.env.PQP_DOCS_SKIP_GOOGLE_TAG && !process.argv.includes("dev");
const appLandingPath = "/paint-estimate-app";
const appLandingHref = process.argv.includes("dev")
  ? `${process.env.PQP_APP_ORIGIN ?? "http://127.0.0.1:5173"}${appLandingPath}`
  : appLandingPath;
const docsEnvDefine = Object.fromEntries(
  Object.entries(docsEnv).map(([key, value]) => [
    `import.meta.env.${key}`,
    JSON.stringify(value),
  ])
);

// YAML reads an unquoted 2026-10-22 as a Date, so keep article dates as
// plain YYYY-MM-DD strings for the byline and structured data.
function toDateString(value: unknown): string | undefined {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return typeof value === "string" ? value : undefined;
}

export default defineConfig({
  title: "EstimateSync",
  description: "Product pages and user documentation for EstimateSync.",
  appearance: false,
  cleanUrls: true,
  // The es-site repo's editing guide for Claude. It is not a page.
  // landing/page.md previews the web app's landing page at its real route.
  // Only standalone builds include it. In the monorepo, the web app serves
  // /paint-estimate-app, and a docs page there would replace it.
  srcExclude: isStandalone ? ["CLAUDE.md"] : ["CLAUDE.md", "landing/**"],
  rewrites: isStandalone ? { "landing/page.md": "paint-estimate-app.md" } : {},
  outDir: isStandalone ? ".vitepress/dist" : "../dist-docs",
  vite: {
    envDir: isStandalone ? undefined : projectRoot,
    define: {
      ...docsEnvDefine,
      // True only in es-site preview builds. Layout.vue uses it to send the
      // preview's home address to the landing page preview.
      __ES_SITE_PREVIEW__: JSON.stringify(isStandalone),
    },
    plugins: [react()],
    // GitHub Codespaces serves the dev server's preview from *.app.github.dev,
    // which Vite blocks unless it is allowed here.
    server: {
      allowedHosts: [".app.github.dev"],
    },
    resolve: {
      alias: {
        "@docs-support-assistant": isStandalone
          ? path.join(__dirname, "theme/docsSupportAssistantStub.ts")
          : supportAssistantPath,
      },
    },
  },
  head: [
    ["meta", { name: "robots", content: isStandalone ? "noindex,nofollow" : "index,follow" }],
    ["meta", { property: "og:site_name", content: "EstimateSync" }],
  ],
  // VitePress minifies scripts listed under `head` in the built page, then
  // compares them to its unminified copy on route changes. A mismatch would
  // run the Google tag again, so the tag is added to the finished HTML instead.
  transformHtml(html) {
    return loadsGoogleTag ? addGoogleTagToHead(html) : html;
  },
  transformPageData(pageData) {
    const intendedUrl = pageData.frontmatter["intended URL"];
    if (typeof intendedUrl === "string") {
      pageData.frontmatter.canonicalUrl = `${siteUrl}${intendedUrl}`;
    }

    for (const field of ["date", "updated"]) {
      const date = toDateString(pageData.frontmatter[field]);
      if (date) {
        pageData.frontmatter[field] = date;
      }
    }

    delete pageData.frontmatter["source packet"];
    delete pageData.frontmatter.audience;
    delete pageData.frontmatter["intended URL"];
    delete pageData.frontmatter["review status"];
    delete pageData.frontmatter["publish status"];
    delete pageData.frontmatter["source file"];
    delete pageData.frontmatter["generated by"];
  },
  transformHead({ pageData }) {
    const canonicalUrl = pageData.frontmatter.canonicalUrl;
    if (typeof canonicalUrl !== "string") {
      return [];
    }

    const { frontmatter } = pageData;
    const shareImage = `${siteUrl}${frontmatter.ogImage ?? defaultShareImage}`;
    const head: HeadConfig[] = [
      ["link", { rel: "canonical", href: canonicalUrl }],
      ["meta", { property: "og:title", content: pageData.title }],
      ["meta", { property: "og:type", content: "article" }],
      ["meta", { property: "og:url", content: canonicalUrl }],
      ["meta", { property: "og:image", content: shareImage }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ];
    if (pageData.description) {
      head.push(["meta", { property: "og:description", content: pageData.description }]);
    }

    if (frontmatter.pageClass !== "article-page" || typeof frontmatter.date !== "string") {
      return head;
    }

    const dateModified = frontmatter.updated ?? frontmatter.date;
    head.push(
      ["meta", { property: "article:published_time", content: frontmatter.date }],
      ["meta", { property: "article:modified_time", content: dateModified }]
    );
    const article = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pageData.title,
      description: pageData.description,
      image: shareImage,
      url: canonicalUrl,
      mainEntityOfPage: canonicalUrl,
      datePublished: frontmatter.date,
      dateModified,
      author: frontmatter.author
        ? {
            "@type": "Person",
            name: frontmatter.author,
            jobTitle: "Co-founder",
            worksFor: { "@type": "Organization", name: "EstimateSync", url: siteUrl },
          }
        : { "@type": "Organization", name: "EstimateSync", url: siteUrl },
      publisher: {
        "@type": "Organization",
        name: "EstimateSync",
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png` },
      },
    };
    // Escape "<" so article text can never close the script element early.
    head.push([
      "script",
      { type: "application/ld+json" },
      JSON.stringify(article).replace(/</g, "\\u003c"),
    ]);
    return head;
  },
  themeConfig: {
    logo: "/favicon.png",
    logoLink: {
      link: appLandingHref,
      target: "_self",
    },
    siteTitle: "EstimateSync",
    nav: [
      {
        text: "Product",
        items: [
          { text: "Teams", link: "/paint-estimate-app/teams" },
          { text: "Projects", link: "/paint-estimate-app/projects" },
          { text: "Estimating", link: "/paint-estimate-app/estimating" },
          { text: "Payments", link: "/paint-estimate-app/payments" },
          { text: "Contacts and Appointments", link: "/paint-estimate-app/contacts-appointments" },
          { text: "Account Settings", link: "/paint-estimate-app/account-settings" },
        ],
      },
      {
        text: "Articles",
        items: [
          { text: "How to Estimate a Painting Job", link: "/paint-estimate-app/how-to-estimate-a-painting-job" },
          { text: "How to Price a Painting Job", link: "/paint-estimate-app/how-to-price-a-painting-job" },
          { text: "Painting Estimate Spreadsheet", link: "/paint-estimate-app/painting-estimate-spreadsheet" },
        ],
      },
      // Reference is in the footer (theme/SiteFooter.vue).
      { text: "Guides", items: guideLinks },
      // The web app serves these routes, so load them as full pages.
      { text: "Open Console", link: "/console", target: "_self" },
      // theme/NavInviteButton.vue draws this one as the landing page's button.
      {
        component: "NavInviteButton",
        props: {
          text: "Get a beta invite",
          shortText: "Beta invite",
          link: "/paint-estimate-app#waitlist",
        },
      },
    ],
    sidebar: {
      "/paint-estimate-app/": [
        {
          text: "Product Pages",
          items: [
            { text: "Teams", link: "/paint-estimate-app/teams" },
            { text: "Projects", link: "/paint-estimate-app/projects" },
            { text: "Estimating", link: "/paint-estimate-app/estimating" },
            { text: "Payments", link: "/paint-estimate-app/payments" },
            { text: "Contacts and Appointments", link: "/paint-estimate-app/contacts-appointments" },
            { text: "Account Settings", link: "/paint-estimate-app/account-settings" },
          ],
        },
      ],
      "/docs/guide/": [
        {
          text: "Guides",
          items: guideLinks,
        },
      ],
      "/docs/reference/": [
        {
          text: "Reference",
          items: [
            { text: "Items", link: "/docs/reference/items" },
            { text: "Project Statuses", link: "/docs/reference/project-statuses" },
            { text: "Roles and Permissions", link: "/docs/reference/roles-and-permissions" },
            { text: "Payment Settings", link: "/docs/reference/payment-settings" },
            { text: "Glossary", link: "/docs/reference/glossary" },
          ],
        },
      ],
    },
    search: {
      provider: "local",
      options: {
        detailedView: true,
      },
    },
  },
});
