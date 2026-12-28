import portrait from "./waleed-shah.webp";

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

/** Replace the file to change the picture. The home page crops it to the head and shoulders. */
export const profile = {
  image: portrait,
  alt: "Illustrated portrait of Waleed Shah in a blue suit and striped tie",
};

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
  // Shown on the home page. Only facts already stated in this file.
  facts: [
    { title: "6 years", text: "of freelance design" },
    { title: "Two scripts", text: "Arabic and English layouts" },
    { title: "Computer science", text: "degree, plus Google UX Design" },
    { title: "Open to work", text: "full-time roles in Dubai" },
  ],
  // TODO(waleed): check these lines describe your work the way you would
  services: [
    {
      title: "Logo and brand identity",
      text: "A mark, its colours and type, and the rules that hold them together.",
    },
    {
      title: "Social media campaigns",
      text: "One idea carried across a set of posts, so each belongs to the next.",
    },
    {
      title: "Packaging",
      text: "Labels and boxes that match the brand and read clearly on a shelf.",
    },
    {
      title: "UI/UX for apps and websites",
      text: "User flows, wireframes and finished screens, planned with the build in mind.",
    },
    {
      title: "Arabic and English layouts",
      text: "The same design working right to left and left to right.",
    },
  ],
  // TODO(waleed): check these steps match how you work
  process: [
    { title: "Find the problem", text: "Who is it for, and what is getting in their way?" },
    { title: "Make the key decision", text: "Choose the one idea that everything else follows." },
    { title: "Try versions", text: "Sketches and wireframes, kept only if they move the idea on." },
    { title: "Finish it", text: "Final artwork, checked at the size people will see it." },
    { title: "Look again", text: "What happened, or what I would test next." },
  ],
  // TODO(waleed): add the university and the years
  education: ["BS in Computer Science", "Google UX Design certificate"],
};
