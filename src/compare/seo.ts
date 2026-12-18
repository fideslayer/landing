import { PRICING_PATH } from "../pricing/pricing-page";
import { COMPETITORS } from "./competitors";
import { HUB_PATH, competitorPath } from "./pages";
import { POSITIONING } from "./shared";
import type { Competitor } from "./types";

export const ORIGIN = "https://fideslayer.com";

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  jsonLd: object[];
};

const crumb = (name: string, path: string, position: number) => ({
  "@type": "ListItem",
  position,
  name,
  item: `${ORIGIN}${path}`,
});

const hubMeta = (): RouteMeta => ({
  path: HUB_PATH,
  title:
    "FidesLayer vs the alternatives: code review, QA platforms and spec tools",
  description: `${POSITIONING} Compare FidesLayer with ${COMPETITORS.length} tools.`,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "FidesLayer vs the alternatives",
      url: `${ORIGIN}${HUB_PATH}`,
      description: POSITIONING,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: COMPETITORS.map((c, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `FidesLayer vs ${c.name}`,
          url: `${ORIGIN}${competitorPath(c.slug)}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [crumb("Home", "/", 1), crumb("Compare", HUB_PATH, 2)],
    },
  ],
});

const competitorMeta = (c: Competitor): RouteMeta => ({
  path: competitorPath(c.slug),
  title: `FidesLayer vs ${c.name}: proof that the feature works on every PR`,
  description: c.lead,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `FidesLayer vs ${c.name}`,
      url: `${ORIGIN}${competitorPath(c.slug)}`,
      description: c.lead,
      isPartOf: { "@type": "CollectionPage", url: `${ORIGIN}${HUB_PATH}` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        crumb("Home", "/", 1),
        crumb("Compare", HUB_PATH, 2),
        crumb(`FidesLayer vs ${c.name}`, competitorPath(c.slug), 3),
      ],
    },
  ],
});

const pricingMeta = (): RouteMeta => ({
  path: PRICING_PATH,
  title: "FidesLayer pricing: free during the design-partner pilot",
  description:
    "FidesLayer is free during the design-partner pilot. There is no price for now, and a free tier comes later.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "FidesLayer pricing",
      url: `${ORIGIN}${PRICING_PATH}`,
      description:
        "FidesLayer is free during the design-partner pilot. There is no price for now, and a free tier comes later.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        crumb("Home", "/", 1),
        crumb("Pricing", PRICING_PATH, 2),
      ],
    },
  ],
});

export const ROUTES: RouteMeta[] = [
  hubMeta(),
  ...COMPETITORS.map(competitorMeta),
  pricingMeta(),
];

const escapeAttribute = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

const escapeText = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

// "<" is escaped so JSON-LD can never close its own script tag.
const jsonLdScript = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>`;

export function headTags(route: RouteMeta): string {
  const url = `${ORIGIN}${route.path}`;
  const title = escapeAttribute(route.title);
  const description = escapeAttribute(route.description);
  return [
    `<title>${escapeText(route.title)}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="FidesLayer" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    ...route.jsonLd.map(jsonLdScript),
  ].join("\n    ");
}

export function sitemapXml(): string {
  const urls = ["/", ...ROUTES.map((route) => route.path)];
  const entries = urls.map(
    (path) => `  <url><loc>${ORIGIN}${path}</loc></url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
}
