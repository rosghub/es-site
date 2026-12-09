// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe("VitePress config", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("adds the Google tag to production pages and leaves staging pages alone", async () => {
    const page = "<html><head></head></html>";

    vi.resetModules();
    const production = (await import("./config")).default;
    expect(await production.transformHtml?.(page, "", {} as never)).toContain("GTM-K7VZDH83");

    vi.stubEnv("PQP_DOCS_ENV", "staging");
    vi.resetModules();
    const staging = (await import("./config")).default;
    expect(await staging.transformHtml?.(page, "", {} as never)).toBe(page);
  });

  it("leaves pages alone in the docs build that npm run dev serves", async () => {
    const page = "<html><head></head></html>";
    const packageJson = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../../package.json"), "utf8"),
    );

    expect(packageJson.scripts.dev).toContain("PQP_DOCS_SKIP_GOOGLE_TAG=1 npm run docs:build");

    vi.stubEnv("PQP_DOCS_SKIP_GOOGLE_TAG", "1");
    vi.resetModules();
    const dev = (await import("./config")).default;
    expect(await dev.transformHtml?.(page, "", {} as never)).toBe(page);
  });

  it("orders the header as plain links, one Features and Guides menu, then the beta invite", async () => {
    vi.resetModules();
    const { default: config, betaInviteNavLabel } = await import("./config");
    const {
      betaInviteNavLink,
      betaInviteNavShortLabel,
      featureNavItems,
      featuresAndGuidesNav,
      footerResourceLinks,
      guideNavItems,
      teamsNavItem,
      topNavLinks,
    } = await import("../site-nav");
    const nav = config.themeConfig?.nav ?? [];
    const configSource = fs.readFileSync(path.join(__dirname, "config.ts"), "utf8");
    const navSource = fs.readFileSync(path.join(__dirname, "../site-nav.ts"), "utf8");
    const landingSource = fs.readFileSync(path.join(__dirname, "../landing/LandingPage.tsx"), "utf8");
    const footerSource = fs.readFileSync(path.join(__dirname, "theme/SiteFooter.vue"), "utf8");
    const link = ({ text, link: href }: { text: string; link: string }) => ({ text, link: href });

    expect(navSource.match(/Get a beta invite/g)).toEqual(["Get a beta invite"]);
    expect(configSource).not.toContain("Get a beta invite");
    expect(configSource).toContain('from "../site-nav"');
    expect(landingSource).toContain('from "../site-nav"');
    expect(footerSource).toContain("footerResourceLinks");
    expect(topNavLinks.map((item) => item.text)).toEqual([
      "Estimating",
      "Estimates & Invoices",
      "Get Paid",
    ]);
    expect(nav).toEqual([
      ...topNavLinks.map(link),
      {
        text: featuresAndGuidesNav.text,
        items: featuresAndGuidesNav.groups.map((group) => ({
          text: group.text,
          items: group.items.map(link),
        })),
      },
      {
        component: "NavInviteButton",
        props: {
          text: betaInviteNavLabel,
          shortText: betaInviteNavShortLabel,
          link: betaInviteNavLink,
        },
      },
    ]);
    expect(featureNavItems.map((item) => item.link)).toEqual([
      "/paint-estimate-app/estimating",
      "/paint-estimate-app/projects",
      "/paint-estimate-app/payments",
      "/paint-estimate-app/contacts-appointments",
    ]);
    expect(guideNavItems.map((item) => item.text)).toEqual([
      "How to Price a Painting Job",
      "How to Estimate a Painting Job",
      "Painting Estimate Spreadsheet",
    ]);
    expect(footerResourceLinks).toEqual([
      { text: "Guides", link: "/docs/guide/account-team-access" },
      { text: "Reference", link: "/docs/reference/items" },
      teamsNavItem,
      { text: "Account Settings", link: "/paint-estimate-app/account-settings" },
    ]);
    expect(nav).not.toContainEqual(expect.objectContaining({ text: "Get started" }));
    expect(nav).not.toContainEqual(expect.objectContaining({ text: "Help" }));
    expect(nav).not.toContainEqual(expect.objectContaining({ text: "Open Console" }));
    expect(JSON.stringify(nav)).not.toContain("/paint-estimate-app/teams");
    expect(JSON.stringify(nav)).not.toContain("/paint-estimate-app/account-settings");
    expect(JSON.stringify(nav)).not.toContain("/docs/");
    expect(landingSource).not.toContain("Open Console");
  });

  it("groups the marketing sidebar into Features and Guides", async () => {
    vi.resetModules();
    const config = (await import("./config")).default;
    const { featureNavItems, guideNavItems, teamsNavItem } = await import("../site-nav");
    const link = ({ text, link: href }: { text: string; link: string }) => ({ text, link: href });

    expect(config.themeConfig?.sidebar?.["/paint-estimate-app/"]).toEqual([
      {
        text: "Features",
        items: [...featureNavItems.map(link), link(teamsNavItem)],
      },
      {
        text: "Guides",
        items: guideNavItems.map(link),
      },
    ]);
  });

  it("points the top-left brand link to the React landing page", () => {
    const configSource = fs.readFileSync(path.join(__dirname, "config.ts"), "utf8");

    expect(configSource).toContain('const appLandingPath = "/paint-estimate-app";');
    expect(configSource).toContain('process.env.PQP_APP_ORIGIN ?? "http://127.0.0.1:5173"');
    expect(configSource).toContain("link: appLandingHref");
    expect(configSource).toContain('target: "_self"');
  });

  it("loads Vite env variables from the React app root for docs assistant Firebase config", () => {
    const configSource = fs.readFileSync(path.join(__dirname, "config.ts"), "utf8");

    expect(configSource).toContain('const projectRoot = path.resolve(__dirname, "../..");');
    expect(configSource).toContain("envDir: isStandalone ? undefined : projectRoot");
  });

  it("builds the monorepo site into dist-docs with the real support assistant", async () => {
    vi.resetModules();
    const config = (await import("./config")).default;

    expect(config.outDir).toBe("../dist-docs");
    expect(config.head).toContainEqual(["meta", { name: "robots", content: "index,follow" }]);
    expect(config.vite?.resolve?.alias).toEqual({
      "@docs-support-assistant": path.resolve(
        __dirname,
        "../../src/components/support/DocsSupportAssistantRoot.tsx",
      ),
    });
  });

  it("builds an unindexed preview without the tag or assistant when the app is absent", async () => {
    const existsSync = fs.existsSync;
    const assistantPath = path.resolve(
      __dirname,
      "../../src/components/support/DocsSupportAssistantRoot.tsx",
    );
    vi.spyOn(fs, "existsSync").mockImplementation((file) =>
      file === assistantPath ? false : existsSync(file),
    );
    const page = "<html><head></head></html>";

    vi.resetModules();
    const preview = (await import("./config")).default;

    expect(preview.outDir).toBe(".vitepress/dist");
    expect(preview.head).toContainEqual(["meta", { name: "robots", content: "noindex,nofollow" }]);
    expect(preview.vite?.resolve?.alias).toEqual({
      "@docs-support-assistant": path.join(__dirname, "theme/docsSupportAssistantStub.ts"),
    });
    expect(await preview.transformHtml?.(page, "", {} as never)).toBe(page);
  });

  it("lists the integrations walkthrough in the Guides sidebar", () => {
    const configSource = fs.readFileSync(path.join(__dirname, "config.ts"), "utf8");

    expect(configSource).toContain(
      '{ text: "Integrations", link: "/docs/guide/integrations" }',
    );
  });
});
