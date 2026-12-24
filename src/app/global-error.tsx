"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

/** Shown only when the whole page fails, so it cannot rely on the site's styles. */
export default function GlobalError({ error }: { error: Error }) {
  useEffect(() => {
    import("@/lib/sentry-client")
      .then(({ captureException }) => captureException(error))
      .catch(() => {});
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: "3rem 1.25rem",
          background: "#f3f5f8",
          color: "#22121b",
          font: "1.125rem/1.6 sans-serif",
        }}
      >
        <main>
          <h1>Something went wrong</h1>
          <p>
            Reload the page, or email me at{" "}
            <a href={`mailto:${site.email}`} style={{ color: "#7a1f3d" }}>
              {site.email}
            </a>
            .
          </p>
        </main>
      </body>
    </html>
  );
}
