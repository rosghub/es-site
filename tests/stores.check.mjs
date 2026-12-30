import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { iosAvailable, listing, release, stores, tryApp } from "../src/config/stores.mjs";
const apple = "https://apps.apple.com/us/app/estimatesync/id987654321";
const google =
  "https://play.google.com/store/apps/details?id=com.estimatesync.mobile";
test("published store links are valid listings", () => {
  release(stores);
});
test("independent pending and active listings", () => {
  for (const a of [null, apple])
    for (const g of [null, google]) {
      assert.equal(listing("apple", a), a);
      assert.equal(listing("google", g), g);
      const check = () => release({ apple: a, google: g });
      if (a && g) check();
      else assert.throws(check);
    }
});
test("the try-the-app answer follows iPhone availability", () => {
  assert.match(tryApp(true), /App Store or Google Play/);
  assert.doesNotMatch(tryApp(true), /waitlist/i);
  assert.match(tryApp(false), /Google Play.*Join iOS waitlist/);
  assert.doesNotMatch(tryApp(false), /App Store/);
  assert.equal(tryApp(), tryApp(iosAvailable));
});
test("reject redirects, non-listings, placeholders and mismatched hosts", () => {
  for (const bad of [
    undefined,
    "",
    "pending",
    "https://estimatesync.com/paint-estimate-app",
    "https://apps.apple.com/",
    google,
    apple + "?next=/",
    apple.replace("https", "http"),
    apple.replace("estimatesync", "placeholder"),
  ])
    assert.throws(() => release({ apple: bad, google }));
  for (const bad of [
    apple,
    google + "&next=/",
    google.replace("play.google.com", "play.google.com.test"),
  ])
    assert.throws(() => release({ apple, google: bad }));
});

test("iOS accepts email signups while Google Play remains available", { skip: iosAvailable }, () => {
  const { pages } = JSON.parse(readFileSync(".public-docs-manifest.json", "utf8"));
  for (const { intendedUrl } of pages) {
    const html = readFileSync("dist" + intendedUrl + ".html", "utf8");
    const download = html.split('id="download"')[1].split("</section>")[0];
    assert.match(download, /<label[^>]*for="ios-email"[^>]*>Join iOS waitlist<\/label>/);
    assert.match(download, /<input[^>]*type="email"[^>]*required[^>]*maxlength="254"/);
    assert.match(download, /<button[^>]*type="submit"[^>]*disabled[^>]*>Join<\/button>/);
    assert.doesNotMatch(download, /type="radio"|Coming soon to iOS/);
    assert.doesNotMatch(html, /apps\.apple\.com|ios-badge\.svg/);
    assert.ok(download.includes('href="' + stores.google + '"'), intendedUrl);
    assert.match(download, /android-badge\.png" alt="Get it on Google Play"/);
    assert.match(html.split("<footer")[1], /href="#download"/);
  }
});

test("each page has one official badge pair in the download section", { skip: !iosAvailable }, () => {
  const { pages } = JSON.parse(
    readFileSync(".public-docs-manifest.json", "utf8"),
  );
  for (const { intendedUrl } of pages) {
    const html = readFileSync("dist" + intendedUrl + ".html", "utf8");
    const download = html.split('id="download"')[1].split("</section>")[0];
    const badges = [
      ...html.matchAll(
        /<img [^>]*src="\/(?:ios-badge\.svg|android-badge\.png)"[^>]*>/g,
      ),
    ];
    assert.equal(badges.length, 2, intendedUrl);
    assert.match(
      badges[0][0],
      /ios-badge\.svg" alt="Download on the App Store"/,
    );
    assert.match(
      badges[1][0],
      /android-badge\.png" alt="Get it on Google Play"/,
    );
    for (const [badge] of badges)
      assert.ok(download.includes(badge), intendedUrl);
    assert.match(html.split("<footer")[1], /href="#download"/);
    for (const [platform, href] of Object.entries(stores)) {
      const tag = download.match(
        new RegExp('<[^>]+data-platform="' + platform + '"[^>]*>'),
      )[0];
      assert.ok(tag.startsWith("<a ") && tag.includes('href="' + href + '"'));
      assert.match(tag, /target="_blank"/);
      assert.match(tag, /rel="noopener"/);
    }
    assert.doesNotMatch(html, /Link pending/i);
  }
});
