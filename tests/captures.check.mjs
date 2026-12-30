import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { captures } from "../src/config/captures.mjs";

const page = (route) => readFileSync("dist/" + route + ".html", "utf8");
const png = (path) => {
  const data = readFileSync(path);
  const chunks = [];
  for (let i = 8; i < data.length; i += 12 + data.readUInt32BE(i))
    chunks.push(data.toString("latin1", i + 4, i + 8));
  return {
    width: data.readUInt32BE(16),
    height: data.readUInt32BE(20),
    chunks: new Set(chunks),
  };
};

test("reviewed captures are metadata-free PNGs at their stated sizes", () => {
  for (const shot of Object.values(captures)) {
    assert.match(shot.src, /^\/captures\/(?:maple|demo)-[a-z-]+\.png$/);
    assert.ok(shot.alt.length > 40, shot.src);
    for (const [path, width] of [
      [shot.src, shot.width],
      [shot.small, 288],
    ]) {
      assert.ok(existsSync("dist" + path), path);
      const image = png("public" + path);
      assert.equal(image.width, width, path);
      if (path === shot.src) assert.equal(image.height, shot.height, path);
      assert.deepEqual([...image.chunks].sort(), ["IDAT", "IEND", "IHDR"]);
    }
  }
});

test("home pairs the measured room with its editor before the founder story", () => {
  const html = page("paint-estimate-app");
  const [hero, editor, story] = html.split('id="hero"')[1].split("</section>");
  assert.ok(hero.includes("/maple-room.svg"));
  assert.match(hero, /setup and prep/);
  assert.match(editor, /href="\/paint-estimate-app\/estimating"/);
  assert.ok(editor.includes(captures.roomSetup.src));
  assert.match(editor, /\$233/);
  assert.doesNotMatch(editor, /Screen description/);
  assert.ok(story.includes('id="founder-title"'));
  const room = readFileSync("dist/maple-room.svg", "utf8");
  for (const label of [
    "23 ft", "10 ft", "9 ft", "2 windows", "1 door",
    "Baseboard", "Setup", "Fix drywall crack",
  ]) assert.ok(room.includes(label), label);
});

// Slots without a reviewed capture keep their text description.
const placements = {
  "paint-estimate-app": [["roomSetup"], 0],
  "paint-estimate-app/estimating": [
    ["missingHeight", "measuredRoom", "pricingSummary"],
    0,
  ],
  "paint-estimate-app/quick-estimates": [
    [
      "livingRoom",
      "heightField",
      "livingRoomRepair",
      "roomProperties",
      "defaultItems",
      "ceilingItem",
    ],
    0,
  ],
  "paint-estimate-app/estimates-invoices": [
    [
      "customerProposal",
      "livingRoom",
      "demoDisplayOptions",
      "demoProjectNotes",
      "demoSentVersion",
      "crewWorkOrder",
      "demoSampleInvoice",
    ],
    0,
  ],
  "paint-estimate-app/production-rate-calculations": [
    [
      "ceilingItem",
      "demoCeilingItem",
      "demoBathroomEstimate",
      "demoSpindlesItem",
      "demoPrepFlatRate",
      "demoSentVersion",
      "demoProjectNotes",
      "demoDoorBothSides",
      "demoRoomDefaults",
      "demoRepairItemTypes",
    ],
    0,
  ],
  "paint-estimate-app/projects": [["customerProposal", "crewWorkOrder"], 0],
  "paint-estimate-app/payments": [["checkReceipt"], 0],
  "paint-estimate-app/teams": [[], 1],
  "paint-estimate-app/how-to-estimate-a-painting-job": [["livingRoom"], 0],
  "paint-estimate-app/how-to-price-a-painting-job": [["wallItem"], 0],
  "paint-estimate-app/painting-estimate-spreadsheet": [["wallRates"], 1],
};

test("each slot shows its reviewed capture or keeps its description", () => {
  for (const [route, [names, pending]] of Object.entries(placements)) {
    const html = page(route);
    const images = [...html.matchAll(/<img [^>]*src="\/captures\/[^>]*>/g)];
    assert.equal(images.length, names.length, route);
    names.forEach((name, i) => {
      const shot = captures[name];
      const tag = images[i][0];
      assert.ok(tag.includes('src="' + shot.src + '"'), route);
      assert.ok(tag.includes('alt="' + shot.alt + '"'), route);
      assert.ok(tag.includes('width="' + shot.width + '"'), route);
      assert.ok(tag.includes('height="' + shot.height + '"'), route);
      assert.match(tag, /loading="(?:lazy|eager)"/, route);
      assert.ok(
        tag.includes(
          'srcset="' +
            shot.small +
            " 288w, " +
            shot.src +
            " " +
            shot.width +
            'w"',
        ),
        route,
      );
    });
    assert.equal(
      html.match(/<summary[^>]*>Screen description<\/summary>\s*<div data-nosnippet/g)?.length ?? 0,
      pending,
      route,
    );
  }
});

test("published captures are all registered, and new ones are all placed", () => {
  const registered = Object.values(captures).flatMap((c) => [c.src, c.small]);
  assert.deepEqual(
    readdirSync("public/captures").map((file) => "/captures/" + file).sort(),
    registered.sort(),
  );
  const placed = new Set(Object.values(placements).flatMap(([names]) => names));
  for (const name of Object.keys(captures))
    if (name.startsWith("demo")) assert.ok(placed.has(name), name);
});

test("app screens reach pages only through the capture registry", () => {
  for (const file of readdirSync("dist", { recursive: true })) {
    if (!file.endsWith(".html")) continue;
    const html = readFileSync("dist/" + file, "utf8");
    for (const [, src] of html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)) {
      assert.doesNotMatch(src, /^\/(?:video|recordings)\//, file);
      if (src.startsWith("/media/"))
        assert.match(
          src,
          /^\/media\/(?:estimate-checks|crm-workspace-integration|estimates-invoices|payment-requests)\/[a-z0-9-]+\.jpg$/,
          file,
        );
    }
  }
  assert.ok(!existsSync("dist/recordings"));
});
