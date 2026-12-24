import { site } from "@/content/site";

/** Only the links that have been filled in. */
export const profileLinks = [
  { short: "Email", label: site.email, href: `mailto:${site.email}`, on: true },
  {
    short: "WhatsApp",
    label: "Message me on WhatsApp",
    href: `https://wa.me/${site.whatsapp}`,
    on: Boolean(site.whatsapp),
  },
  {
    short: "LinkedIn",
    label: "LinkedIn",
    href: site.linkedin,
    on: Boolean(site.linkedin),
  },
  { short: "Behance", label: "Behance", href: site.behance, on: true },
  {
    short: "CV",
    label: "Download my CV (PDF)",
    href: site.cv,
    on: Boolean(site.cv),
  },
].filter((link) => link.on);
