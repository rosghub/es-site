// Preserve the existing Cloudflare Pages output path.
import { cpSync, rmSync, writeFileSync } from "node:fs";
import { home } from "../src/config/site.mjs";
const output = new URL("../.vitepress/dist/", import.meta.url);
rmSync(output, { recursive: true, force: true });
cpSync(new URL("../dist/", import.meta.url), output, { recursive: true });

// The application owns index.html. Only the standalone preview needs one.
writeFileSync(
  new URL("index.html", output),
  `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${home}">
<title>EstimateSync</title>
<a href="${home}">Open EstimateSync</a>
</html>
`,
);
