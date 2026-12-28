import type { StaticImageData } from "next/image";
import type { Project } from "@/db/schema";
import type { ProjectImage } from "@/lib/project-schema";
import eloraArtwork from "./projects/elora-3.webp";
import eloraFront from "./projects/elora-1.webp";
import eloraSide from "./projects/elora-2.webp";
import franklinLaptop from "./projects/franklin-2.webp";
import franklinScreen from "./projects/franklin-1.webp";
import lumeraArtwork from "./projects/lumera-1.webp";
import lumeraBillboard from "./projects/lumera-3.webp";
import lumeraWall from "./projects/lumera-2.webp";
import trackblazeCover from "./projects/trackblaze-cover.webp";
import trackblazePhones from "./projects/trackblaze-phones.webp";
import trackblazePoster from "./projects/trackblaze-poster.webp";
import trackblazeScreens from "./projects/trackblaze-screens.webp";
import trackblazeStyle from "./projects/trackblaze-style.webp";

const image = (
  { src, width, height }: StaticImageData,
  section: ProjectImage["section"],
  alt: string,
): ProjectImage => ({ url: src, width, height, section, alt });

type Details = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "year"
  | "role"
  | "tools"
  | "problem"
  | "decision"
  | "outcome"
  | "images"
>;

const concept = (details: Details, position: number): Project => ({
  ...details,
  id: details.slug,
  kind: "Personal concept",
  clientName: "",
  position,
  publishedAt: new Date("2026-12-28"),
  updatedAt: new Date("2026-12-28"),
});

/**
 * Projects kept in the code, so the gallery works without a database. A
 * dashboard project with the same slug replaces the one here.
 *
 * Images and facts come from Waleed's Behance page.
 * TODO(waleed): check the wording, above all "problem" and "outcome".
 */
export const starterProjects: Project[] = [
  {
    slug: "luxury-beauty",
    title: "Luxury beauty campaign",
    summary:
      "Billboards for two beauty brands, Élora and Luméra: one dark and cinematic, one pale and open.",
    year: 2026,
    role: "Graphic design",
    tools: ["Photoshop"],
    problem:
      "A billboard has to show a face, a headline and a brand name at once, and people only pass it for a moment. In a luxury beauty campaign it also has to stay calm, so nothing can compete with the portrait.",
    decision:
      "Each portrait stays the focal point, and the words sit in the empty space around it.\n\nFor Élora, the headline sits in the dark side of the picture. Deep burgundy and soft rose link the background, the clothing and the lips.\n\nFor Luméra, a pale background leaves room for black type, so the dark lips and green jacket carry the colour.",
    outcome:
      "I would view both billboards at a small size and for only a few seconds, to see whether the brand name is read as quickly as the headline.",
    images: [
      image(eloraFront, "cover", "Élora billboard on a tiled station wall as a train passes: a woman in a rose satin top beside the words The Art of Elegance"),
      image(eloraArtwork, "final", "Élora artwork: a portrait on burgundy and rose, with the headline The Art of Elegance on the dark left side"),
      image(eloraSide, "final", "The Élora billboard seen from an angle in the station"),
      image(lumeraArtwork, "final", "Luméra Beauty artwork: a woman with dark lipstick and a green jacket on a pale background, with the headline Unveil Your Inner Glow"),
      image(lumeraWall, "final", "Luméra Beauty artwork on the side of a building under a blue sky"),
      image(lumeraBillboard, "final", "Luméra Beauty artwork on a roadside billboard"),
    ],
  },
  {
    slug: "trackblaze",
    title: "TrackBlaze",
    summary:
      "A mobile app concept that tracks runs and jogs, and rewards people for reaching their goals.",
    year: 2024,
    role: "UI design",
    tools: ["Figma", "Photoshop"],
    problem:
      "Staying active every day takes motivation. TrackBlaze needed to show distance, pace, time and calories clearly, and also give people a reason to come back for the next run.",
    decision:
      "Rewards sit next to the numbers. Medals, a weekly rank and group challenges appear alongside the running data.\n\nOn a run screen the distance is the largest thing, with the other figures grouped in one panel below it. Purple carries the brand, while orange and green mark activities and challenges.",
    outcome:
      "I would ask runners to find their distance and pace while moving, and check whether the challenge screen makes them want to join.",
    images: [
      image(trackblazeCover, "cover", "Two phones showing the TrackBlaze welcome screen and a 5.17 kilometre morning run"),
      image(trackblazeStyle, "process", "TrackBlaze style sheet: the Poppins typeface in five sizes and a palette of green, two purples, orange, white and black"),
      image(trackblazePoster, "final", "TrackBlaze poster: the logo and two phones above the words Ignite Your Fitness Journey"),
      image(trackblazeScreens, "final", "Eight TrackBlaze screens, including welcome, run details, running activity, home, challenges and a participant list"),
      image(trackblazePhones, "final", "Eleven TrackBlaze screens shown on phones, in light and dark versions"),
    ],
  },
  {
    slug: "franklin",
    title: "Franklin travel guide",
    summary:
      "A travel dashboard concept that brings destinations, hotels, flights and reviews onto one screen.",
    year: 2024,
    role: "UI design",
    tools: ["Figma"],
    problem:
      "Planning a trip means comparing places, hotels, flights and reviews. Franklin puts them all in one place without making the first screen feel crowded.",
    decision:
      "Every subject gets its own card and its own colour: gold for hotels, green for flights, and a large orange card for new places.\n\nThe background stays dark and quiet, so the cards stand out and the headline on the left has space.",
    outcome:
      "I would ask people to find a hotel, a flight and a review from this screen, to see whether the cards are understood as buttons.",
    images: [
      image(franklinLaptop, "cover", "The Franklin travel dashboard on a laptop"),
      image(franklinScreen, "final", "Franklin dashboard: the headline Explore must-see places beside coloured cards for new places, hotels, flights, recommended places and reviews"),
    ],
  },
].map(concept);
