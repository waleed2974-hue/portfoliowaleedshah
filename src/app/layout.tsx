import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeScript } from "@/components/theme-toggle";
import { site } from "@/content/site";
import "./globals.css";

// "subsets" only decides what is preloaded. The Arabic letters are still
// served from this site, and load when a page shows Arabic text.
const alexandria = Alexandria({
  subsets: ["latin"],
  variable: "--font-alexandria",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f8" },
    { media: "(prefers-color-scheme: dark)", color: "#160a10" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${alexandria.variable} ${plex.variable}`}
      suppressHydrationWarning // scripts add data-theme and data-hero-seen
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeScript />
        <a
          href="#content"
          className="sr-only min-h-11 items-center rounded-control bg-wine text-paper focus:not-sr-only focus:absolute focus:inline-flex focus:start-5 focus:top-3 focus:z-30 focus:px-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* Each page brings its own <main>. */}
        <div
          id="content"
          tabIndex={-1}
          className="flex flex-1 flex-col outline-none"
        >
          {children}
        </div>
        <SiteFooter />
        {/* Both scripts only exist on Vercel. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
