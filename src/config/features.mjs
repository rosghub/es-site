import { home } from "./site.mjs";

// The six feature pages. Until a feature has its own page, `href` points to
// the closest live page. When the page is ready, change `href` to it and add
// a `summary`, which also lists the feature on the home page.
export const features = {
  quick: {
    label: "Designed for Quick Estimates",
    href: home + "/quick-estimates",
    summary:
      "Add rooms, surfaces, repairs and photos while the job is in front of you.",
  },
  mistakes: {
    label: "Catch Mistakes Before You Send",
    href: home + "/estimate-checks",
  },
  calculations: {
    label: "Custom Line Items & Production Rates",
    href: home + "/production-rate-calculations",
    summary:
      "Price each line item your way, then check the production rate, coats and coverage behind it.",
  },
  workspace: {
    label: "CRM & Workspace Integration",
    href: home + "/crm-workspace-integration",
    summary:
      "Bring leads into EstimateSync and send estimate or sold-job updates to your other tools.",
  },
  documents: {
    label: "Configurable Estimates and Invoices",
    href: home + "/estimates-invoices",
  },
  payments: {
    label: "Payment Requests",
    href: home + "/payment-requests",
  },
};
