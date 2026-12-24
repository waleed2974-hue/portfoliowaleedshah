import { sentryOptions } from "@/lib/sentry-options";

// Loaded after the page, so error tracking never slows down the first view.
if (sentryOptions.enabled) {
  const start = () =>
    import("@/lib/sentry-client")
      .then(({ init }) => init(sentryOptions))
      .catch(() => {}); // blocked by an ad blocker: the site works without it
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
