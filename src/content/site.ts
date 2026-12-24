export const site = {
  name: "Waleed Shah",
  fullName: "Syed Waleed Shah",
  nameArabic: "وليد شاه", // TODO(waleed): confirm spelling
  role: "Graphic and UI designer in Dubai",
  description:
    "Campaigns, brand identity and app design, with Arabic and English layouts.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "syedwaleed.1990@outlook.com",
  behance: "https://www.behance.net/syedwaleed",

  // Each of these stays off the site while it is empty.
  linkedin: "", // TODO(waleed): the link on Behance is broken, add the real one
  whatsapp: "", // TODO(waleed): to show it, add the number as digits only: 9715...
  cv: "", // TODO(waleed): put the PDF in public/, then write "/waleed-shah-cv.pdf"
  messageRetention: "", // TODO(waleed): how long you keep messages, for example "12 months"
} as const;

/** Facts from https://www.behance.net/syedwaleed/info, read on 24 December 2026. */
export const about = {
  bio: [
    "I'm Syed Waleed Shah, a graphic and UI/UX designer based in Dubai.",
    "I have 6 years of freelance experience in branding, social media, packaging and app design. My degree is in computer science, so I also look at how a design will be built and used.",
    "I'm looking for a full-time graphic, digital or UI design role.",
  ],
  skills: [
    "Logo and brand identity",
    "Social media campaigns",
    "Packaging",
    "UI/UX design for apps and websites",
    "Arabic and English layouts",
  ],
  // TODO(waleed): add the university and the years
  education: ["BS in Computer Science", "Google UX Design certificate"],
};
