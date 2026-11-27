import { ASSETS } from "@/lib/assets";

export interface HomeReviewRecord {
  id: string;
  name: string;
  location: string;
  quote: string;
  portraitAsset: string;
  stars: number;
}

export const HOME_REVIEWS: HomeReviewRecord[] = [
  {
    id: "review-01",
    name: "James Wilson",
    location: "Austin, TX",
    quote:
      "\"I discovered Podlux during a quiet commute and got hooked instantly. The conversations feel genuine and thoughtful, and every episode leaves me with something new to think about.\"",
    portraitAsset: ASSETS.homeReview01,
    stars: 5,
  },
  {
    id: "review-02",
    name: "Marry Lue",
    location: "Denver, CO",
    quote:
      "Every episode feels like a conversation with a friend who has done the homework. The guests are sharp, the editing is tight, and I always walk away with one idea I can use that same week.",
    portraitAsset: ASSETS.homeReview02,
    stars: 5,
  },
  {
    id: "review-03",
    name: "Daniel Brooks",
    location: "Seattle, WA",
    quote:
      "I found Podlux on a long road trip and binged ten episodes straight. The interviews on creativity and failure completely changed how I approach my own side projects.",
    portraitAsset: ASSETS.homeReview03,
    stars: 5,
  },
  {
    id: "review-04",
    name: "Wade Warren",
    location: "Plano, TX",
    quote:
      "Clear audio, honest hosts and zero fluff. It is the only podcast I recommend to my whole team, and the behind-the-scenes episodes are an absolute gem.",
    portraitAsset: ASSETS.homeReview04,
    stars: 5,
  },
];
