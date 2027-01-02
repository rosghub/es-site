import { home, estimating } from "./site.mjs";

// The six feature pages. Until a feature has its own page, `href` points to
// the closest live page. When the page is ready, change `href` to it and add
// `homeLink` for the link beside its example on the homepage.
export const features = {
  quick: {
    label: "Designed for Quick Estimates",
    href: home + "/quick-estimates",
    homeLink: "Take a tour of the room editor",
  },
  mistakes: {
    label: "Catch Mistakes Before You Send",
    href: estimating,
  },
  calculations: {
    label: "Custom Line Items & Production Rates",
    href: home + "/production-rate-calculations",
    homeLink: "Explore line item pricing and production rates",
  },
  workspace: {
    label: "CRM & Workspace Integration",
    href: "/docs/guide/integrations",
  },
  documents: {
    label: "Configurable Estimates and Invoices",
    href: home + "/account-settings",
  },
  payments: {
    label: "Payment Requests",
    href: home + "/payments",
  },
};
