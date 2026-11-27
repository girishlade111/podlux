import { ASSETS } from "@/lib/assets";

export interface AboutReviewRecord {
  id: string;
  name: string;
  roleOrLocation: string;
  quote: string;
  portraitAsset: string;
  stars: number;
}

export const ABOUT_REVIEWS: AboutReviewRecord[] = [
  {
    id: "about-rev-01",
    name: "Emma Rose",
    roleOrLocation: "Plano, TX",
    quote:
      "\"I started listening to Podlux on my morning walks and now I can't imagine my routine without it. The host asks the questions I actually want answered, and every guest brings something fresh to the table.\"",
    portraitAsset: ASSETS.aboutReview01,
    stars: 5,
  },
  {
    id: "about-rev-02",
    name: "Maya Lin",
    roleOrLocation: "Las Vegas, NV",
    quote:
      "\"What sets this podcast apart is the depth of conversation. It never feels rushed or scripted. I've picked up more practical insight from a few episodes than months of scrolling through articles.\"",
    portraitAsset: ASSETS.aboutReview02,
    stars: 5,
  },
  {
    id: "about-rev-03",
    name: "Nora Grace",
    roleOrLocation: "Marketing Manager",
    quote:
      "\"I've recommended Podlux to almost everyone I know. The variety of guests keeps things interesting, and the host has a way of making even complex topics easy to follow and enjoyable.\"",
    portraitAsset: ASSETS.aboutReview03,
    stars: 5,
  },
  {
    id: "about-rev-04",
    name: "Jack William",
    roleOrLocation: "Creative Director",
    quote:
      "\"Podlux has become my go-to during long drives. The storytelling is engaging, the audio quality is excellent, and I always finish an episode feeling like I learned something worth sharing.\"",
    portraitAsset: ASSETS.aboutReview04,
    stars: 5,
  },
  {
    id: "about-rev-05",
    name: "Emma Thompson",
    roleOrLocation: "SEO Specialist",
    quote:
      "\"The episodes are perfectly paced for my lunch break. Every guest shares real stories instead of empty advice, and I always come back to the show notes to revisit the best moments.\"",
    portraitAsset: ASSETS.aboutReview05,
    stars: 5,
  },
  {
    id: "about-rev-06",
    name: "James Anderson",
    roleOrLocation: "Head of Marketing",
    quote:
      "\"Our whole team listens to Podlux on Fridays. The conversations on leadership and creativity spark our best discussions, and the hosts make every topic feel approachable.\"",
    portraitAsset: ASSETS.aboutReview06,
    stars: 5,
  },
];
