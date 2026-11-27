import { ASSETS } from "@/lib/assets";

export interface FeaturedPodcastRecord {
  id: string;
  indexLabel: string;
  topic: string;
  description: string;
  mainImageAsset: string;
  mainImageAlt: string;
  supportImageAsset: string;
  supportImageAlt: string;
  order: number;
}

export const FEATURED_PODCASTS: FeaturedPodcastRecord[] = [
  {
    id: "featured-01",
    indexLabel: "01",
    topic: "Business & Entrepreneurship",
    description:
      "Insightful conversations with founders, builders, and leaders sharing the real strategies, setbacks, and breakthroughs behind sustainable businesses.",
    mainImageAsset: ASSETS.featuredMain01,
    mainImageAlt: "Two women wearing headphones in a podcast studio with exposed brick",
    supportImageAsset: ASSETS.featuredSupport01,
    supportImageAlt: "Two podcast hosts conversing at a studio desk",
    order: 1,
  },
  {
    id: "featured-02",
    indexLabel: "02",
    topic: "Creativity & Design",
    description:
      "Deep dives into visual storytelling, craft, and creative direction with designers and makers shaping memorable brands and digital experiences.",
    mainImageAsset: ASSETS.featuredMain02,
    mainImageAlt: "Two participants recording across a table under green-toned studio light",
    supportImageAsset: ASSETS.featuredSupport02,
    supportImageAlt: "Speaker in blue shirt speaking into a broadcast microphone",
    order: 2,
  },
  {
    id: "featured-03",
    indexLabel: "03",
    topic: "Leadership & Career",
    description:
      "Candid stories about navigating career pivots, mentoring teams, and building long-term momentum with clarity and purpose.",
    mainImageAsset: ASSETS.featuredMain03,
    mainImageAlt: "Bearded host and guest recording a podcast episode together",
    supportImageAsset: ASSETS.featuredSupport03,
    supportImageAlt: "Two young creators recording in a colorful brick studio",
    order: 3,
  },
];
