export const iosAvailable = false;

export const stores = {
  apple: "https://apps.apple.com/app/id6827731541",
  google: "https://play.google.com/store/apps/details?id=com.estimatesync.app",
};

// The "How do I try the app?" answer for the current store availability.
export const tryApp = (ios = iosAvailable) =>
  ios
    ? "Get EstimateSync from the App Store or Google Play."
    : "Get the Android app on Google Play. For iPhone, enter your email under Join iOS waitlist.";

export function listing(platform, value) {
  if (value === null) return null;
  const valid =
    platform === "apple"
      ? /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w-]+\/)?id[1-9]\d{5,12}$/
      : /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z]\w*(?:\.[a-zA-Z]\w*)+$/;
  if (
    typeof value !== "string" ||
    !valid.test(value) ||
    /placeholder|example|pending|your[-_]?app|id1234567890?$/i.test(value)
  )
    throw Error("Expected a direct HTTPS listing for " + platform);
  return value;
}
export function release(config) {
  for (const key of Object.keys(stores))
    if (!listing(key, config[key]))
      throw Error("Store link pending for " + key);
}
