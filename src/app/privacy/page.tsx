import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website collects, why, and who handles it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="shell py-10 md:py-16">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        Privacy
      </h1>
      <div className="mt-8 grid max-w-[68ch] gap-4 [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-semibold">
        <h2>When you send a message</h2>
        <p>
          The contact form asks for your name, email address and message. I use
          them only to reply to you. The website does not save them in its
          database. They are sent to my email inbox through a service called
          Resend.
        </p>
        <p>
          To stop spam, Cloudflare Turnstile checks that you are a person, and
          your IP address is counted for about two hours by a service called
          Upstash.
        </p>
        {site.messageRetention && (
          <p>I delete messages after {site.messageRetention}.</p>
        )}

        <h2>When you visit</h2>
        <p>
          Vercel hosts this website. Its analytics count page visits and
          loading speed without cookies. If something breaks, an error report
          goes to a service called Sentry. Your message text is never part of
          that report.
        </p>
        <p>
          The website keeps one note in your browser, so the opening animation
          plays only once. It is removed when you close the tab. If you
          switch between light and dark mode, your browser remembers that too.
        </p>

        <h2>Your data</h2>
        <p>
          To ask what I hold about you, or to have it deleted, write to{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
