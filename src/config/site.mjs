export const origin = "https://estimatesync.com";
export const brand = "EstimateSync";
export const home = "/paint-estimate-app";
export const sample = "/sample-estimate";
export const estimating = home + "/estimating";
export const guide = home + "/how-to-estimate-a-painting-job";
export const groups = {
  Product: [
    ["Estimating", estimating],
    ["Proposals & Work Orders", home + "/projects"],
    ["Invoices & Payments", home + "/payments"],
    ["Teams", home + "/teams"],
  ],
  Resources: [
    ["Sample Estimate", sample],
    ["How to Estimate a Painting Job", guide],
    ["How to Price a Painting Job", home + "/how-to-price-a-painting-job"],
    ["Painting Estimate Spreadsheet", home + "/painting-estimate-spreadsheet"],
    ["Help Center", "/docs/guide/account-team-access"],
  ],
};
export const direct = [
  ["Pricing", "/pricing"],
  ["Our Story", "/our-story"],
];
export const support = [
  ["Guides", "/docs/guide/account-team-access"],
  ["Reference", "/docs/reference/items"],
  ["Contact", "mailto:support@estimatesync.com"],
  ["Open Console", "/console"],
  ["App Store & Google Play", "#download"],
  ["Privacy", "/privacy"],
  ["Delete account", "/delete-account"],
];
export const share = {
  path: "/maple-street.png",
  alt: "EstimateSync. Price the whole room. A nail-hole repair is marked beside the door.",
};
export const cleanPath = (path) => path.replace(/(?:\.html|\/)$/, "") || "/";
