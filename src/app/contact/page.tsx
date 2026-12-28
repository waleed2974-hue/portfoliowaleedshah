import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { profileLinks } from "@/components/profile-links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Waleed Shah a message about a design role in Dubai.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  // Without its spam check the form cannot send, so only the links are shown.
  const formReady = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  return (
    <main className="shell py-8 md:py-10">
      <h1 className="text-[clamp(3.5rem,13vw,13rem)] leading-[0.95] font-semibold tracking-tight">
        Contact
      </h1>
      <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-12 md:gap-6">
        {formReady && (
          <div className="md:col-span-7">
            <noscript>
              <p className="mb-6">
                This form needs JavaScript. You can email me instead.
              </p>
            </noscript>
            <ContactForm />
            <p className="mt-4 text-muted">
              I use your details only to reply.{" "}
              <Link href="/privacy" className="text-accent underline">
                Privacy
              </Link>
            </p>
          </div>
        )}
        <section
          className={
            formReady ? "md:col-span-4 md:col-start-9"
              : "md:col-span-12"
          }
        >
          <h2 className="text-2xl font-semibold">
            {formReady ? "Or reach me directly" : "Reach me directly"}
          </h2>
          <ul className="mt-3">
            {profileLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`text-link break-all ${formReady ? "" : "py-3 font-display text-2xl leading-tight font-semibold md:text-6xl"}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
