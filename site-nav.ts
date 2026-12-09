// The main menu and the footer links that used to live in that menu.
// The homepage and the VitePress header both read this file.

export type SiteNavLink = {
  text: string;
  link: string;
};

// The primary nav invite button. Rename it on this line.
export const betaInviteNavLabel = "Get a beta invite";
export const betaInviteNavShortLabel = "Beta invite";
export const betaInviteNavLink = "/paint-estimate-app#waitlist";

export const featureNavItems: SiteNavLink[] = [
  { text: "Room-by-Room Estimating", link: "/paint-estimate-app/estimating" },
  { text: "Estimates and Invoices", link: "/paint-estimate-app/projects" },
  { text: "Payment Requests", link: "/paint-estimate-app/payments" },
  { text: "Contacts and Appointments", link: "/paint-estimate-app/contacts-appointments" },
];

export const guideNavItems: SiteNavLink[] = [
  { text: "How to Price a Painting Job", link: "/paint-estimate-app/how-to-price-a-painting-job" },
  { text: "How to Estimate a Painting Job", link: "/paint-estimate-app/how-to-estimate-a-painting-job" },
  { text: "Painting Estimate Spreadsheet", link: "/paint-estimate-app/painting-estimate-spreadsheet" },
];

export const topNavLinks: SiteNavLink[] = [
  { text: "Estimating", link: "/paint-estimate-app/estimating" },
  { text: "Estimates & Invoices", link: "/paint-estimate-app/projects" },
  { text: "Get Paid", link: "/paint-estimate-app/payments" },
];

export const featuresAndGuidesNav = {
  text: "Features & Guides",
  groups: [
    { text: "Features", items: featureNavItems },
    { text: "Guides", items: guideNavItems },
  ],
};

export const teamsNavItem: SiteNavLink = {
  text: "Teams",
  link: "/paint-estimate-app/teams",
};

export const accountSettingsNavItem: SiteNavLink = {
  text: "Account Settings",
  link: "/paint-estimate-app/account-settings",
};

// Docs, Teams, and Account Settings stay reachable after leaving the top menu.
export const footerResourceLinks: SiteNavLink[] = [
  { text: "Guides", link: "/docs/guide/account-team-access" },
  { text: "Reference", link: "/docs/reference/items" },
  teamsNavItem,
  accountSettingsNavItem,
];
