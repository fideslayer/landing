import { renderToString } from "react-dom/server";
import { findCompetitor } from "../compare/competitors";
import { ComparePage, HUB_PATH, HubPage } from "../compare/pages";
import { ROUTES, headTags, sitemapXml } from "../compare/seo";

export { ROUTES, sitemapXml };

function renderBody(path: string): string | undefined {
  if (path === HUB_PATH) return renderToString(<HubPage />);
  const slug = path.slice(HUB_PATH.length).replace(/\/$/, "");
  const competitor = findCompetitor(slug);
  return competitor === undefined
    ? undefined
    : renderToString(<ComparePage competitor={competitor} />);
}

/** Fill the landing HTML template with one comparison route; undefined when the path is not a route. */
export function renderDocument(
  template: string,
  path: string,
): string | undefined {
  const route = ROUTES.find((candidate) => candidate.path === path);
  const body = renderBody(path);
  if (route === undefined || body === undefined) return undefined;
  return template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(
      /<meta\s+(?:name|property)="(?:description|og:[^"]*|twitter:[^"]*)"[^>]*>/g,
      "",
    )
    .replace("</head>", () => `    ${headTags(route)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}
