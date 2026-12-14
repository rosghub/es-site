// The EstimateSync landing page at estimatesync.com/paint-estimate-app.
//
// This file renders the page's visible content. The page's title and search
// result description are in landingHead.ts. The web app wraps this page, adds
// the working waitlist form, and writes landingHead into the page's head. In
// the es-site repo, landing/page.md shows it as a preview with a placeholder
// form.
import { Fragment, useEffect, useRef, type ComponentType } from "react";
import bannerImage from "./banner.png";
import PhoneScreenshot from "./PhoneScreenshot";
import { landingHead } from "./landingHead";
import "./LandingPage.css";

export type LandingWaitlistFormProps = {
    placeholder: string;
    submitLabel: string;
    successMessage: string;
};

type LandingPageProps = {
    WaitlistForm: ComponentType<LandingWaitlistFormProps>;
};

const phoneScreenshotSizes =
    "(max-width: 600px) 240px, (max-width: 960px) 260px, " +
    "(max-width: 1152px) 288px, (max-width: 1440px) 25vw, 360px";
const landingPath = "/paint-estimate-app";
const privacyPolicyPath = "/privacy";
const hostingBaseUrl = `https://${import.meta.env.VITE_HOSTING_DOMAIN || "estimatesync.com"}`;

const featureHighlights = [
    {
        icon: "⚡",
        title: "Designed for Quick Estimates",
        description:
            "Add rooms, surfaces, repairs, and photos in seconds.",
        href: "/paint-estimate-app/estimating",
    },
    {
        icon: "⚠️",
        title: "Catch Mistakes Before You Send",
        description:
            "Rooms missing wall or ceiling dimensions get flagged before the client sees a number.",
        href: "/paint-estimate-app/estimating",
    },
    {
        icon: "⏱",
        title: "Industry-Trusted Calculations",
        description:
            "Use production rates, production area, and spread rate to price each room accurately.",
        href: "/paint-estimate-app/how-to-price-a-painting-job",
    },
    {
        icon: "🔄",
        title: "Keep your CRM",
        description:
            "Leads and sold-job updates can move through webhooks and APIs. EstimateSync is not a CRM.",
        href: "/docs/guide/integrations",
    },
    {
        icon: "📄",
        title: "Configurable estimates and invoices",
        description:
            "Brand each document with your logo and terms, and control the details customers see.",
        href: "/paint-estimate-app/account-settings",
    },
    {
        icon: "💳",
        title: "Payment Requests",
        description:
            "Get paid your way: Venmo, PayPal, or whatever you use.",
        href: "/paint-estimate-app/payments",
    },
];

const featureShowcaseSections = [
    {
        id: "calculator",
        visualType: "phone",
        labelIcon: "🧮",
        label: "Estimate Builder",
        title: "Build your estimate room by room",
        description:
            "EstimateSync comes ready for real painting jobs. Start with built-in production rates, then adjust the time for each room to match what you know the job takes.",
        bullets: [
            "Add rooms, surfaces, and individual work items",
            "Set surface types, coats, and prep work",
            "Use production rates and spread rates for each item",
            "Review labor, materials, and totals before you send",
        ],
        learnMoreUrl: "/paint-estimate-app/estimating",
        learnMoreLabel: "Explore estimating features",
        imageSrc: "/screenshots/item-editor.png",
        imageAlt: "Walls item with coats, production rate, and production area",
    },
    {
        id: "team",
        visualType: "laptop",
        labelIcon: "🧾",
        label: "Professional Invoicing",
        title: "Configurable invoicing",
        description:
            "Send branded invoices with clear email messaging, built-in payment requests, and timely notifications that keep every customer informed.",
        bullets: [
            "Customize document layouts, scope, notes, terms, and branding",
            "Write and reuse email messages for estimates, invoices, and follow-ups",
            "Request payment through Venmo, PayPal, or your own link",
            "Get notified when documents are viewed and payment statuses change",
        ],
        learnMoreUrl: "/paint-estimate-app/payments",
        learnMoreLabel: "Explore payments and invoices",
        imageSrc: "/invoice-laptop2.png",
        imageAlt: "Laptop showing a branded painting invoice with a room total and line items",
        alternateBackground: true,
    },
    {
        id: "crm",
        visualType: "phone",
        labelIcon: "💳",
        label: "Payment Collection",
        title: "Track balances and payments.",
        description:
            "Send payment requests, collect deposits, and keep a complete ledger for every job.",
        bullets: [
            "Send payment reminders",
            "Record all payments throughout the job",
            "Send receipts",
            "Get notified when payments arrive",
        ],
        learnMoreUrl: "/paint-estimate-app/payments",
        learnMoreLabel: "Explore payments and ledger tracking",
        imageSrc: "/screenshots/payments.png",
        imageAlt: "Payment progress screen with an open balance, a payment request, and payment history",
        alternate: true,
        alternateBackground: false,
    },
];

const walkthroughSteps = [
    {
        icon: "📋",
        step: "Step 01",
        title: "Create the Project",
        description:
            "Create a project from a contact or appointment with your default items and pricing ready to go.",
    },
    {
        icon: "🚪",
        step: "Step 02",
        title: "Walk Room by Room",
        description:
            "Enter rooms as you walk through. Record dimensions, take notes, snap photos.",
    },
    {
        icon: "⚙️",
        step: "Step 03",
        title: "Dial In Your Numbers",
        description:
            "Fine tune production rates, spread rate, labor rate and markup. Watch your time, materials, and gross margin update in real time as you adjust.",
    },
    {
        icon: "📤",
        step: "Step 04",
        title: "Send the Estimate",
        description:
            "Send a branded proposal before you leave. The estimate gets finished in the house, not at the kitchen table at 11 p.m.",
    },
];

const productionRatesAnswer =
    "No. They're a starting point. If you price by days per room, set those times directly and adjust each room up or down.";

const homepageFaqs = [
    {
        question: "Is EstimateSync free?",
        answer:
            "EstimateSync is in an invite-only beta on Google Play and the App Store. It's free to start. No credit card required.",
    },
    {
        question: "Does it work on Android and iPhone or iPad?",
        answer:
            "Yes. EstimateSync is available on iOS and Android, for phone and tablet.",
    },
    {
        question: "What makes it different from other painting estimate apps?",
        answer:
            "You estimate room by room, with production rates and spread rates you set yourself. EstimateSync was built by a painter with 15 years of estimating.",
    },
    {
        question: "How do I send estimates and get paid?",
        answer:
            "Send a branded proposal from your phone, then get paid your way. Put your Venmo, PayPal, or whatever payment link you already use on the invoice. Credit card processing through Square is planned but isn't live yet.",
    },
];

const landingStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            name: landingHead.title,
            description: landingHead.description,
            url: `${hostingBaseUrl}${landingPath}`,
        },
        {
            "@type": "SoftwareApplication",
            name: "EstimateSync",
            applicationCategory: "BusinessApplication",
            operatingSystem: "iOS, Android",
            url: `${hostingBaseUrl}${landingPath}`,
            description: landingHead.description,
        },
        {
            "@type": "FAQPage",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Do I have to use production rates?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: productionRatesAnswer,
                    },
                },
                ...homepageFaqs.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            ],
        },
    ],
};

function BetaInviteCta({
    title,
    copy,
    buttonLabel = "Get a beta invite →",
    secondaryHref,
    secondaryLabel,
}: {
    title: string;
    copy: string;
    buttonLabel?: string;
    secondaryHref?: string;
    secondaryLabel?: string;
}) {
    return (
        <aside className="landing-beta-cta" aria-label="Get a beta invite">
            <div>
                <p className="landing-beta-cta-title">{title}</p>
                <p>{copy}</p>
            </div>
            <div className="landing-beta-cta-actions">
                <a href="#waitlist" className="hero-btn-primary">
                    {buttonLabel}
                </a>
                {secondaryHref && secondaryLabel ? (
                    <a href={secondaryHref} className="landing-beta-cta-secondary">
                        {secondaryLabel}
                        <span aria-hidden="true">→</span>
                    </a>
                ) : null}
            </div>
        </aside>
    );
}

const fieldArticles = [
    {
        title: "How to estimate a painting job, room by room",
        href: "/paint-estimate-app/how-to-estimate-a-painting-job",
    },
    {
        title: "How to price a painting job",
        href: "/paint-estimate-app/how-to-price-a-painting-job",
    },
    {
        title: "Painting estimate spreadsheet: what to track",
        href: "/paint-estimate-app/painting-estimate-spreadsheet",
    },
];

// The header menus. They link to the site's other pages, and use the same
// section names as the header on those pages.
type NavMenu = {
    label: string;
    items: { title: string; description?: string; href: string }[];
};

const navMenus: NavMenu[] = [
    {
        label: "Product",
        items: [
            {
                title: "Estimating",
                description: "Price each room with production rates, spread rates, and markup.",
                href: "/paint-estimate-app/estimating",
            },
            {
                title: "Projects",
                description: "Status, versions, totals, and payments for every job in one place.",
                href: "/paint-estimate-app/projects",
            },
            {
                title: "Payments",
                description: "Send invoices, collect deposits, and track what's still owed.",
                href: "/paint-estimate-app/payments",
            },
            {
                title: "Teams",
                description: "One shared workspace for everyone who touches an estimate.",
                href: "/paint-estimate-app/teams",
            },
            {
                title: "Contacts and Appointments",
                description: "Customer intake from first contact to scheduled walkthrough.",
                href: "/paint-estimate-app/contacts-appointments",
            },
        ],
    },
    {
        label: "Articles",
        items: [
            {
                title: "How to Estimate a Painting Job",
                href: "/paint-estimate-app/how-to-estimate-a-painting-job",
            },
            {
                title: "How to Price a Painting Job",
                href: "/paint-estimate-app/how-to-price-a-painting-job",
            },
            {
                title: "Painting Estimate Spreadsheet",
                href: "/paint-estimate-app/painting-estimate-spreadsheet",
            },
        ],
    },
    {
        label: "Guides",
        items: [
            { title: "Account and Team Access", href: "/docs/guide/account-team-access" },
            { title: "Projects, Estimates, and Invoices", href: "/docs/guide/projects-estimates-invoices" },
            { title: "Project Editor", href: "/docs/guide/project-editor" },
            { title: "Contacts and Appointments", href: "/docs/guide/contacts-appointments" },
            { title: "Account Settings", href: "/docs/guide/account-settings" },
            { title: "Integrations", href: "/docs/guide/integrations" },
        ],
    },
];

// The footer's Help list. Reference isn't in the header.
const helpLinks = [
    { title: "Guides", href: "/docs/guide/account-team-access" },
    { title: "Reference", href: "/docs/reference/items" },
];

type FeatureIconName = "rooms" | "estimate" | "payments" | "contacts";

function FeatureIcon({ name }: { name: FeatureIconName }) {
    const navy = "#1e2d4a";
    const amber = "#f5a623";
    const cream = "#fff8ee";
    const ink = "#4e5f7a";
    const shared = {
        viewBox: "0 0 220 108",
        role: "img" as const,
        focusable: false,
        "aria-hidden": true as const,
    };
    const label = {
        fontFamily: "Manrope, Segoe UI, sans-serif",
        fill: navy,
    };
    if (name === "rooms") {
        return (
            <svg {...shared}>
                <rect x="1" y="1" width="218" height="102" rx="16" fill={cream} stroke={navy} strokeWidth="1.5" />
                <text x="16" y="26" fontSize="15" fontWeight="800" {...label}>Rooms</text>
                <rect x="118" y="10" width="86" height="24" rx="12" fill={amber} />
                <text x="161" y="27" textAnchor="middle" fontSize="13" fontWeight="800" {...label}>$3,452</text>
                {[0, 1].map((row) => (
                    <g key={row} transform={`translate(0 ${row * 28})`}>
                        <circle cx="24" cy="58" r="10" fill={navy} />
                        <text x="24" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">{row + 1}</text>
                        <text x="42" y="62" fontSize="14" fontWeight="700" {...label}>{["Side porch", "Entry"][row]}</text>
                        <text x="204" y="62" textAnchor="end" fontSize="14" fontWeight="800" fill={amber}>{["$668", "$1,568"][row]}</text>
                    </g>
                ))}
            </svg>
        );
    }
    if (name === "estimate") {
        return (
            <svg {...shared}>
                <rect x="46" y="6" width="128" height="96" rx="8" fill="#fff" stroke={navy} strokeWidth="1.5" />
                <rect x="58" y="16" width="46" height="22" rx="4" fill={amber} />
                <text x="81" y="31" textAnchor="middle" fontSize="11" fontWeight="800" {...label}>Logo</text>
                <text x="160" y="26" textAnchor="end" fontSize="9" fill={ink}>Apr 3, 2026</text>
                <text x="160" y="38" textAnchor="end" fontSize="9" fill={ink}>EST-260124</text>
                <path d="M58 48h104" stroke="#e4e0d8" strokeWidth="1.5" />
                <text x="58" y="64" fontSize="12" fontWeight="800" {...label}>Room 1</text>
                <text x="162" y="64" textAnchor="end" fontSize="12" fontWeight="800" {...label}>$1,361</text>
                <path d="M58 78h70" stroke={navy} strokeWidth="1.4" />
                <text x="58" y="92" fontSize="9" fill={ink}>Signature</text>
            </svg>
        );
    }
    if (name === "payments") {
        return (
            <svg {...shared}>
                <rect x="1" y="1" width="218" height="106" rx="16" fill={cream} stroke={navy} strokeWidth="1.5" />
                <text x="16" y="28" fontSize="14" fontWeight="800" {...label}>Payment request</text>
                <text x="204" y="28" textAnchor="end" fontSize="14" fontWeight="800" {...label}>$1,678</text>
                <rect x="16" y="44" width="72" height="26" rx="13" fill={navy} />
                <text x="52" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">Venmo</text>
                <rect x="96" y="44" width="72" height="26" rx="13" fill={amber} />
                <text x="132" y="62" textAnchor="middle" fontSize="12" fontWeight="800" {...label}>PayPal</text>
                <rect x="16" y="78" width="78" height="20" rx="10" fill="#fff" stroke={navy} strokeWidth="1.4" />
                <path d="M26 88l4 4 8-8" fill="none" stroke={amber} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <text x="44" y="92" fontSize="11" fontWeight="800" {...label}>Paid</text>
            </svg>
        );
    }
    return (
        <svg {...shared}>
            <rect x="1" y="1" width="218" height="106" rx="16" fill={cream} stroke={navy} strokeWidth="1.5" />
            <circle cx="36" cy="40" r="16" fill={amber} />
            <circle cx="36" cy="36" r="6" fill={navy} />
            <path d="M26 50c2-5 6-7 10-7s8 2 10 7" fill="none" stroke={navy} strokeWidth="1.8" strokeLinecap="round" />
            <text x="62" y="36" fontSize="14" fontWeight="800" {...label}>Alex Rivera</text>
            <text x="62" y="54" fontSize="12" fill={ink}>Walkthrough</text>
            <rect x="150" y="22" width="52" height="58" rx="8" fill="#fff" stroke={navy} strokeWidth="1.5" />
            <rect x="150" y="22" width="52" height="16" rx="8" fill={navy} />
            <text x="176" y="34" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">AUG</text>
            <text x="176" y="62" textAnchor="middle" fontSize="18" fontWeight="800" {...label}>24</text>
            <text x="16" y="90" fontSize="12" fontWeight="700" {...label}>10:00 AM</text>
        </svg>
    );
}

const featureOverviewCards: {
    title: string;
    href: string;
    benefit: string;
    icon: FeatureIconName;
}[] = [
    {
        title: "Room-by-Room Estimating",
        href: "/paint-estimate-app/estimating",
        benefit: "Add rooms and photos in seconds.",
        icon: "rooms",
    },
    {
        title: "Branded Estimates and Invoices",
        href: "/paint-estimate-app/projects",
        benefit: "Brand each document with your logo and terms.",
        icon: "estimate",
    },
    {
        title: "Payment Requests",
        href: "/paint-estimate-app/payments",
        benefit: "Get paid your way: Venmo, PayPal, or whatever you use.",
        icon: "payments",
    },
    {
        title: "Contacts and Appointments",
        href: "/paint-estimate-app/contacts-appointments",
        benefit: "From first contact to the walkthrough.",
        icon: "contacts",
    },
];

// Each menu is a <details> element, so it opens without JavaScript. This
// script only closes the other menus when one opens, and closes every menu
// on Escape or on a click outside the header.
function LandingNav() {
    const navRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav) {
            return;
        }

        const openMenus = () => Array.from(nav.querySelectorAll("details[open]"));
        const closeMenus = (except?: Element) => {
            openMenus().forEach((menu) => {
                if (menu !== except) {
                    menu.removeAttribute("open");
                }
            });
        };
        const handleToggle = (event: Event) => {
            const menu = event.target;
            if (menu instanceof HTMLDetailsElement && menu.open) {
                closeMenus(menu);
            }
        };
        const handleClick = (event: MouseEvent) => {
            if (!(event.target instanceof Node) || !nav.contains(event.target)) {
                closeMenus();
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") {
                return;
            }
            const focusedMenu = openMenus().find((menu) => menu.contains(document.activeElement));
            closeMenus();
            focusedMenu?.querySelector("summary")?.focus();
        };

        // The toggle event doesn't bubble, so listen for it while it captures.
        nav.addEventListener("toggle", handleToggle, true);
        document.addEventListener("click", handleClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            nav.removeEventListener("toggle", handleToggle, true);
            document.removeEventListener("click", handleClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <nav ref={navRef} className="landing-nav" aria-label="Main navigation">
            <a href={landingPath} aria-label="EstimateSync Home" className="nav-logo">
                <img src={bannerImage} alt="EstimateSync" className="landing-logo" />
            </a>
            <ul className="nav-links">
                {navMenus.map((menu) => (
                    <li key={menu.label}>
                        <details className="landing-nav-menu">
                            <summary className="nav-link landing-nav-menu-trigger">{menu.label}</summary>
                            <ul className="landing-nav-menu-panel">
                                {menu.items.map((item) => (
                                    <li key={item.href}>
                                        <a href={item.href} className="landing-nav-menu-item">
                                            <span className="landing-nav-menu-item-title">{item.title}</span>
                                            {item.description && (
                                                <span className="landing-nav-menu-item-description">
                                                    {item.description}
                                                </span>
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </details>
                    </li>
                ))}
            </ul>
            <div className="nav-actions">
                <a href="/console" className="btn-nav-ghost" aria-label="Open Console">
                    <span className="landing-nav-label-long">Open Console</span>
                    <span className="landing-nav-label-short">Console</span>
                </a>
                <a href="#waitlist" className="btn-nav-primary" aria-label="Get a beta invite">
                    <span className="landing-nav-label-long">Get a beta invite →</span>
                    <span className="landing-nav-label-short">Beta invite</span>
                </a>
                <details className="landing-nav-mobile">
                    <summary className="landing-nav-mobile-toggle" aria-label="Menu">
                        <span className="landing-nav-mobile-icon" aria-hidden="true" />
                    </summary>
                    <div className="landing-nav-mobile-panel">
                        {navMenus.map((menu) => (
                            <div key={menu.label} className="landing-nav-mobile-group">
                                <p className="landing-nav-mobile-heading">{menu.label}</p>
                                <ul>
                                    {menu.items.map((item) => (
                                        <li key={item.href}>
                                            <a href={item.href} className="landing-nav-mobile-link">
                                                {item.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </details>
            </div>
        </nav>
    );
}

export default function LandingPage({ WaitlistForm }: LandingPageProps) {
    return (
        <div className="landing-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(landingStructuredData).replace(/</g, "\\u003c"),
                }}
            />
            <LandingNav />

            <header className="hero-section" id="hero">
                <div className="hero-inner">
                    <div className="hero-left">
                        <div className="hero-badge">Built for painters. Ready from the start.</div>
                        <h1>
                            Start estimating <span>on your phone.</span>
                        </h1>
                        <p className="hero-sub">
                            A paint estimate app for contractors. Bid by the room, by the area, or your own way.
                        </p>
                        <div className="hero-actions">
                            <a href="#waitlist" className="hero-btn-primary">Get a beta invite →</a>
                            <a href="#app-features" className="hero-btn-secondary">
                                See what it does
                                <span aria-hidden="true">↓</span>
                            </a>
                        </div>
                        <ul className="hero-facts">
                            <li>Invite-only beta</li>
                            <li>iPhone, iPad &amp; Android</li>
                            <li>Free to start</li>
                        </ul>
                    </div>
                    <div className="hero-right">
                        <div className="hero-phone">
                            <div className="phone-blob" aria-hidden="true"></div>
                            <div className="shape-blob shape-amber" aria-hidden="true"></div>
                            <div className="shape-blob shape-navy" aria-hidden="true"></div>
                            <PhoneScreenshot
                                src="/screenshots/rooms.png"
                                sizes={phoneScreenshotSizes}
                                alt="Room list with time, materials, and a total for each room"
                                className="landing-device-frame"
                                loading="eager"
                            />
                        </div>
                    </div>
                </div>
            </header>

            <section className="feature-overview" id="app-features" aria-labelledby="app-features-title">
                <div className="feature-overview-inner">
                    <div className="feature-overview-header">
                        <div className="section-label">
                            <span className="section-label-icon">📱</span>
                            One App, Start to Finish
                        </div>
                        <h2 id="app-features-title" className="section-title">
                            From the walkthrough to getting paid
                        </h2>
                    </div>
                    <ul className="feature-overview-grid">
                        {featureOverviewCards.map((card) => (
                            <li key={card.href}>
                                <article className="feature-overview-card">
                                    <span className="feature-overview-visual">
                                        <FeatureIcon name={card.icon} />
                                    </span>
                                    <h3>
                                        <a href={card.href}>{card.title}</a>
                                    </h3>
                                    <p>{card.benefit}</p>
                                    <span className="feature-overview-more" aria-hidden="true">
                                        Learn more →
                                    </span>
                                </article>
                            </li>
                        ))}
                    </ul>
                    <BetaInviteCta
                        title="Estimate the next job from your phone"
                        copy="EstimateSync is in an invite-only beta on the App Store and Google Play. It’s free to start."
                        buttonLabel="Get your free beta invite →"
                        secondaryHref="/paint-estimate-app/estimating"
                        secondaryLabel="See estimating features"
                    />
                </div>
            </section>

            <section className="section contractor-section" id="estimating-app" aria-labelledby="estimating-app-title">
                <div className="section-inner contractor-layout">
                    <div>
                        <div className="features-header">
                            <div className="section-label">
                                <span className="section-label-icon">🎨</span>
                                Made for Painting Contractors
                            </div>
                            <h2 id="estimating-app-title" className="section-title">
                                A painting estimate app built for professional painters
                            </h2>
                            <p className="section-sub">
                                Most estimate apps are invoice apps with a nicer logo. EstimateSync
                                prices a job the way painting contractors do: room by room.
                            </p>
                        </div>
                        <div className="contractor-blocks">
                            <div>
                                <h3>Walk the job, price every room</h3>
                                <p>Add each room as you walk the property, with its surfaces, coats, and prep.</p>
                            </div>
                            <div>
                                <h3>Your rates, your markup</h3>
                                <p>
                                    Your production rates and spread rates work out labor hours and paint,
                                    so you can stand behind every room&apos;s price.
                                </p>
                            </div>
                            <div>
                                <h3>Send it and get paid your way</h3>
                                <p>
                                    Send a branded proposal from your phone, then collect the deposit
                                    through Venmo, PayPal, or whatever you already use.
                                </p>
                            </div>
                        </div>
                        <div className="contractor-cta">
                            <a href="/paint-estimate-app/estimating" className="contractor-cta-link">
                                See how room-by-room estimating works
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                    <PhoneScreenshot
                        src="/screenshots/room-editor.png"
                        sizes="(max-width: 1100px) 260px, 300px"
                        alt="Room screen with dimensions, repairs, and painting items"
                        className="landing-device-frame"
                        loading="lazy"
                    />
                </div>
            </section>

            <section className="features-band" id="features" aria-labelledby="features-title">
                <div className="section">
                    <div className="section-inner">
                        <div className="features-header">
                            <div className="section-label">
                                <span className="section-label-icon">🏆</span>
                                Why Painters Choose Us
                            </div>
                            <h2 id="features-title" className="section-title">
                                Accurate estimates for jobs of every size.
                            </h2>
                            <p className="section-sub">
                                Price work quickly and accurately, protect your margins, and keep customer
                                conversations organized from the first quote to the final invoice.
                            </p>
                        </div>
                        <div className="features-grid">
                            {featureHighlights.map((feature) => (
                                <article className="feature-card" key={feature.title}>
                                    <div className="feature-card-icon" aria-hidden="true">{feature.icon}</div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                    {feature.href ? (
                                        <a className="feature-card-link" href={feature.href}>
                                            Learn more
                                            <span className="feature-card-link-name"> about {feature.title}</span>
                                        </a>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <BetaInviteCta
                title="Try it on your next walkthrough"
                copy="EstimateSync is in an invite-only beta. Enter your email and we’ll send you a beta invite. It’s free to start."
            />

            {featureShowcaseSections.map((section) => (
                <Fragment key={section.id}>
                <section
                    id={section.id}
                    className={`split-section ${section.alternateBackground ? "split-section-alt" : ""}`}
                >
                    <div className={`split-row ${section.alternate ? "split-row-alt" : ""}`}>
                        <div className={`split-visual split-visual-${section.visualType}`}>
                            {section.visualType === "phone" ? (
                                <div className="split-phone-wrap">
                                    <div className="split-phone-blob" aria-hidden="true"></div>
                                    <PhoneScreenshot
                                        src={section.imageSrc}
                                        sizes={phoneScreenshotSizes}
                                        alt={section.imageAlt}
                                        className="landing-device-frame"
                                        loading="lazy"
                                    />
                                </div>
                            ) : (
                                <div className="split-laptop-wrap">
                                    <div className="split-particle split-particle-amber" aria-hidden="true"></div>
                                    <div className="split-particle split-particle-navy" aria-hidden="true"></div>
                                    <img
                                        src={section.imageSrc}
                                        alt={section.imageAlt}
                                        className="split-laptop-visual"
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="split-text">
                            <div className="section-label">
                                <span className="section-label-icon">{section.labelIcon}</span>
                                {section.label}
                            </div>
                            <h2 className="section-title">{section.title}</h2>
                            <p>{section.description}</p>
                            <ul className="split-checks">
                                {section.bullets.map((bullet) => (
                                    <li key={bullet}>
                                        <span className="check-icon" aria-hidden="true">✓</span>
                                        <span>{bullet}</span>
                                    </li>
                                ))}
                            </ul>
                            <a href={section.learnMoreUrl} className="split-learn-more">
                                {section.learnMoreLabel}
                                <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </section>
                {section.id === "calculator" ? (
                    <>
                        <section className="section landing-copy-section" aria-labelledby="your-numbers-title">
                            <div className="section-inner">
                                <h2 id="your-numbers-title" className="section-title">
                                    Your numbers, not ours.
                                </h2>
                                <div className="section-prose">
                                    <p>
                                        Production rates are a starting point, not the final word. A lot of
                                        painters think in days per room: a day or two for a bedroom, four days
                                        for a family room. EstimateSync lets you set the time for each room and
                                        adjust it up or down to match what you know the job will take.
                                    </p>
                                    <p>
                                        No paint estimating software can price a job on its own. You know when
                                        the setup is heavy, the prep is slow, the furniture has to move, or the
                                        client is picky. You also know when it&apos;s worth trimming margin to keep
                                        a crew busy through the winter. EstimateSync does the math and you make
                                        the calls.
                                    </p>
                                </div>
                                <div className="landing-faq">
                                    <h3>Do I have to use production rates?</h3>
                                    <p>{productionRatesAnswer}</p>
                                </div>
                            </div>
                        </section>
                        <BetaInviteCta
                            title="Set the time for each room yourself"
                            copy="Get a beta invite and price a job with your own times, not a template."
                        />
                    </>
                ) : null}
                {section.id === "team" ? (
                    <>
                        <section className="section landing-copy-section" aria-labelledby="keep-more-title">
                            <div className="section-inner">
                                <h2 id="keep-more-title" className="section-title">
                                    Keep more of what you earn.
                                </h2>
                                <div className="section-prose">
                                    <p>
                                        Running a small painting business, I&apos;ve watched a lot of money go to
                                        PayPal, Venmo, and Cash App in processing fees, usually 3 to 4 percent.
                                        Some estimating software adds another 1 to 2 percent on top of that. In
                                        an industry where a 10 percent net margin is typical, the payment
                                        processors and the app can eat half your profit.
                                    </p>
                                    <p>
                                        EstimateSync&apos;s goal is to keep payments as cheap as possible, or free.
                                        You put your own Venmo, PayPal, and other payment links right on the
                                        invoice. When the customer gets the bill, your payment links go with it.
                                        Nobody has to share usernames, and there&apos;s no &ldquo;where do I find
                                        you?&rdquo; back-and-forth.
                                    </p>
                                    <p>
                                        You can add links for every way you get paid right now. Credit card
                                        processing through Square or a similar service is planned but isn&apos;t
                                        live yet.
                                    </p>
                                </div>
                            </div>
                        </section>
                        <BetaInviteCta
                            title="Put your own payment links on the invoice"
                            copy="Get a beta invite. Customers pay you through the services you already use."
                        />
                    </>
                ) : null}
                </Fragment>
            ))}

            <BetaInviteCta
                title="Collect the deposit your way"
                copy="Put your Venmo, PayPal, or other payment link on the invoice, then send it from your phone."
                buttonLabel="Get your free beta invite →"
            />

            <section className="steps-section" aria-labelledby="how-it-works-title">
                <div className="section">
                    <div className="section-inner">
                        <div className="section-label section-label-on-dark">
                            <span className="section-label-icon">🗺️</span>
                            How It Works
                        </div>
                        <h2 id="how-it-works-title" className="section-title section-title-on-dark">
                            Walkthrough to proposal
                            <br />
                            in under 5 minutes
                        </h2>
                        <p className="section-sub section-sub-on-dark">Four steps. One phone. No laptop required.</p>
                        <div className="steps-grid">
                            {walkthroughSteps.map((step, index) => (
                                <article className="step-card" key={step.step}>
                                    <div className="step-icon" aria-hidden="true">{step.icon}</div>
                                    <div className="step-num">{step.step}</div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                    {index < walkthroughSteps.length - 1 ? (
                                        <span className="step-connector" aria-hidden="true">→</span>
                                    ) : null}
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <BetaInviteCta
                title="Finish the estimate before you leave the house"
                copy="Get a beta invite for iOS or Android."
            />

            <section className="founder-section" aria-labelledby="founder-title">
                <div className="section">
                    <div className="section-inner founder-inner">
                        <div>
                            <div className="section-label">
                                <span className="section-label-icon">🖌️</span>
                                From the Field
                            </div>
                            <h2 id="founder-title" className="section-title">
                                Built by a painter who got tired of underbidding
                            </h2>
                            <div className="section-prose">
                                <p>
                                    Most of us started on scrap paper. &ldquo;Bedroom 1, two windows, two
                                    doors, closet included, patch the ceiling.&rdquo; Then a time estimate
                                    at the end of each line. After underbidding a few jobs, you start
                                    breaking it down: setup, prep, each coat, trim, the closet.
                                </p>
                                <p>
                                    I went from a notebook and a pen to a massive spreadsheet built to stop
                                    underbidding. Then a local developer and I turned that spreadsheet into
                                    EstimateSync.
                                </p>
                            </div>
                        </div>
                        <div className="founder-card">
                            <h3>Just your estimates, set up the way you already think.</h3>
                            <ul className="split-checks">
                                <li>
                                    <span className="check-icon" aria-hidden="true">✓</span>
                                    <span>
                                        <strong>Your own catalog:</strong> build items like &ldquo;Ceilings,&rdquo;
                                        &ldquo;Ceiling and walls,&rdquo; or &ldquo;Ceiling, walls, and trim.&rdquo;
                                    </span>
                                </li>
                                <li>
                                    <span className="check-icon" aria-hidden="true">✓</span>
                                    <span>
                                        <strong>Your pricing method:</strong> price by the square foot, set a
                                        flat rate per room, or use time and materials.
                                    </span>
                                </li>
                                <li>
                                    <span className="check-icon" aria-hidden="true">✓</span>
                                    <span>
                                        <strong>Your time per task:</strong> break any room into setup, prep,
                                        coats, and trim, then adjust each one up or down.
                                    </span>
                                </li>
                            </ul>
                            <h3>Works with the tools you already use.</h3>
                            <p>
                                Connects to Google Drive, Google Calendar, and Gmail, with webhooks and
                                APIs for everything else. A QuickBooks integration is coming.
                            </p>
                            <p className="founder-byline">
                                <span className="founder-name">EstimateSync co-founder</span>
                                <span className="founder-role">A painter with 15 years of estimating.</span>
                            </p>
                        </div>
                        <nav className="founder-articles" aria-label="Articles from the field">
                            <span className="founder-articles-label">Read more from the field</span>
                            <ul>
                                {fieldArticles.map((article) => (
                                    <li key={article.href}>
                                        <a href={article.href}>
                                            {article.title}
                                            <span aria-hidden="true">→</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </section>

            <section className="section landing-faq-section" aria-labelledby="homepage-faq-title">
                <div className="section-inner">
                    <h2 id="homepage-faq-title" className="section-title">Questions painters ask</h2>
                    <div className="landing-faq-list">
                        {homepageFaqs.map((item) => (
                            <div className="landing-faq" key={item.question}>
                                <h3>{item.question}</h3>
                                <p>{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <BetaInviteCta
                title="Join the invite-only beta"
                copy="Enter your email below and we’ll send an invite for iPhone, iPad, or Android. It’s free to start."
                buttonLabel="Get your free beta invite →"
            />

            <section className="cta-section" id="waitlist" aria-labelledby="waitlist-title">
                <div className="cta-inner">
                    <div className="cta-badge">
                        <div className="cta-badge-dot"></div>
                        Invite-Only Beta — Now Open
                    </div>
                    <h2 id="waitlist-title" className="cta-title">
                        Ready to bid
                        <br />
                        like a pro?
                    </h2>
                    <p className="cta-copy">
                        EstimateSync is in an invite-only beta on Google Play and the App Store.
                        Enter your email and we&apos;ll send you a beta invite. It&apos;s free to start.
                    </p>
                    <WaitlistForm
                        placeholder="your@email.com"
                        submitLabel="Get a beta invite →"
                        successMessage="Thanks! We'll send your beta invite soon."
                    />
                    <p className="cta-note">
                        No credit card required · Available on iOS & Android · Powered by EstimateSync
                    </p>
                </div>
            </section>

            <footer className="landing-footer" role="contentinfo">
                <div className="footer-inner">
                    <nav className="footer-help" aria-label="Help">
                        <p className="footer-heading">Help</p>
                        <ul>
                            {helpLinks.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.title}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="footer-meta">
                        <div className="footer-links">
                            <a href="/paint-estimate-app/estimating" className="footer-link">Product Pages</a>
                            <a href={hostingBaseUrl} target="_blank" rel="noreferrer" className="footer-link">EstimateSync</a>
                            <a href="https://patchandpaintpros.com" target="_blank" rel="noreferrer" className="footer-link">Patch &amp; Paint Pros</a>
                            <a href={privacyPolicyPath} className="footer-link">Privacy Policy</a>
                        </div>
                        <p className="footer-copy">© {new Date().getFullYear()} EstimateSync</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
