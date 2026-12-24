import type { BrowserOptions } from "@sentry/nextjs";

/**
 * Error reports only: no tracing, no recordings, no logs. Everything that could
 * hold a visitor's message, password or address is switched off.
 */
const dataCollection: BrowserOptions["dataCollection"] = {
  userInfo: false,
  cookies: false,
  httpHeaders: false,
  httpBodies: [],
  urlQueryParams: false,
  databaseQueryData: false,
  stackFrameVariables: false,
};

export const sentryOptions = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
  dataCollection,
};
