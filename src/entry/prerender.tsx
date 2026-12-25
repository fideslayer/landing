import { renderToString } from "react-dom/server";
import App from "./app";
import { findCompetitor } from "../compare/competitors";
import { ComparePage, HUB_PATH, HubPage } from "../compare/pages";
import { HOME_TITLE } from "../home/home-copy";
import { ROUTES, headTags, sitemapXml } from "../compare/seo";
import { NotFoundPage } from "../not-found/not-found-page";
import { PRICING_PATH, PricingPage } from "../pricing/pricing-page";

export { HOME_TITLE, ROUTES, sitemapXml };

/** A route in ROUTES has no page body, so the build cannot write it. */
export class MissingRouteError extends Error {
  constructor(path: string) {
    super(`No page for ${path}`);
    this.name = "MissingRouteError";
  }
}

/** The build cannot fill or check a page from its template. */
export class PrerenderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PrerenderError";
  }
}

function renderBody(path: string): string | undefined {
  if (path === HUB_PATH) return renderToString(<HubPage />);
  if (path === PRICING_PATH) return renderToString(<PricingPage />);
  const slug = path.slice(HUB_PATH.length).replace(/\/$/, "");
  const competitor = findCompetitor(slug);
  return competitor === undefined
    ? undefined
    : renderToString(<ComparePage competitor={competitor} />);
}

function stripHead(template: string): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(
      /<meta\s+(?:name|property)="(?:description|og:[^"]*|twitter:[^"]*)"[^>]*>/g,
      "",
    );
}

/** Fill the landing HTML template with one static route; undefined when the path is not a route. */
export function renderDocument(
  template: string,
  path: string,
): string | undefined {
  const route = ROUTES.find((candidate) => candidate.path === path);
  const body = renderBody(path);
  if (route === undefined || body === undefined) return undefined;
  if (!template.includes("</head>")) {
    throw new PrerenderError("landing template has no </head>");
  }
  return stripHead(template)
    .replace("</head>", () => `    ${headTags(route)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

/** Fill the home page body; the head and app script stay as the template has them. */
export function renderHome(template: string): string {
  if (!template.includes('<div id="root"></div>')) {
    throw new PrerenderError("home template has no root placeholder");
  }
  return template.replace(
    '<div id="root"></div>',
    () => `<div id="root">${renderToString(<App />)}</div>`,
  );
}

export function renderNotFound(template: string): string {
  if (!template.includes('<div id="root"></div>')) {
    throw new PrerenderError("404 template has no root placeholder");
  }
  if (!template.includes("</head>")) {
    throw new PrerenderError("landing template has no </head>");
  }
  return stripHead(template)
    .replace(
      "</head>",
      () =>
        `    <title>Page not found — FidesLayer</title>\n    <meta name="robots" content="noindex" />\n  </head>`,
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${renderToString(<NotFoundPage />)}</div>`,
    );
}
