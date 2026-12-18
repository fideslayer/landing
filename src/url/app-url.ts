import { resolveAppUrl } from "./resolve-app-url";

export const DOCS_URL = "https://docs.fideslayer.com";
export const MCP_DOCS_URL = "https://docs.fideslayer.com/connect-your-agent/";

function readConfiguredAppUrl(): string | undefined {
  const configuredAppUrl: unknown = import.meta.env.VITE_APP_URL;
  return typeof configuredAppUrl === "string" ? configuredAppUrl : undefined;
}

export const APP_URL = resolveAppUrl(readConfiguredAppUrl());
