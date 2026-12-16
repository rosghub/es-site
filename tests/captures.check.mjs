import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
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
    assert.match(shot.src, /^\/captures\/maple-[a-z-]+\.png$/);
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

test("home introduces the room before showing the app below the hero", () => {
  const html = page("paint-estimate-app");
  const [hero, example] = html.split('id="hero"')[1].split("</section>");
  assert.ok(hero.includes("/maple-room.svg"));
  assert.ok(!hero.includes("/captures/"));
  assert.ok(example.includes(captures.livingRoomRepair.src));
  assert.ok(
    example.indexOf("<figcaption") > example.indexOf(captures.livingRoomRepair.src),
  );
});

// Slots without a reviewed capture keep their text description.
const placements = {
  "paint-estimate-app": [["livingRoomRepair"], 0],
  "paint-estimate-app/estimating": [
    ["missingHeight", "measuredRoom", "pricingSummary"],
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
