export const DEFAULT_APP_URL = "https://app.fideslayer.com";

export function resolveAppUrl(configuredAppUrl?: string): string {
  return configuredAppUrl?.trim() || DEFAULT_APP_URL;
}

export default DEFAULT_APP_URL;
