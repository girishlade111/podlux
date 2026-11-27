import { ASSETS } from "@/lib/assets";

export interface EpisodeSection {
  heading: string;
  body: string;
}

export interface EpisodeRecord {
  id: string;
  number: number;
  slug: string;
  title: string;
  displayTitle: string;
  durationLabel: string;
  durationSeconds: number | null;
  listingSpeaker: string;
  detailSpeaker: string;
  coverAsset: string;
  coverAlt: string;
  detailBannerAsset: string;
  audioSource: string | null;
  videoSource: string | null;
  sections: EpisodeSection[];
  relatedEpisodeIds: string[];
  order: number;
  referenceOnly: boolean;
  verificationStatus: "VERIFIED";
}

const SHARED_REFERENCE_SECTIONS: EpisodeSection[] = [
  {
    heading: "Episode Description",
    body: "In this episode of our podcast, we dive deep into the art and science of building a brand that people genuinely trust. Trust is the foundation of every successful business—without it, even the most innovative products struggle to connect with audiences. We explore practical strategies, proven techniques, and real-world examples of brands that have successfully created a loyal following. From understanding your audience’s core needs to crafting a consistent and authentic voice, we break down the steps that make a brand not just recognizable, but genuinely respected.",
  },
  {
    heading: "The Power of Trust",
    body: "Trust is the foundation of every successful brand. Without it, even the most beautifully designed products or carefully crafted messages fall flat. In today’s crowded market, where consumers are bombarded with options and messages every single day, building a brand that people trust is not just a nice-to-have — it’s essential.",
  },
  {
    heading: "Reliability Builds Reputation",
    body: "Another key component is reliability. A trusted brand delivers on its promises, every single time. Whether it’s shipping products on schedule, providing consistent service, or maintaining quality standards, reliability becomes the backbone of reputation. Consumers are more likely to recommend brands they can count on, and word-of-mouth remains one of the strongest tools in building long-term credibility.",
  },
  {
    heading: "Trust is a Journey",
    body: "Building a brand that people trust isn’t an overnight process. It requires dedication, clear values, and a willingness to adapt while staying true to your core mission. But when done correctly, trust transforms casual customers into loyal advocates and elevates a brand beyond the competition. Every interaction, every message, and every product becomes an opportunity to reinforce and authenticity — the very pillars of trust.",
  },
];

export const EPISODES: EpisodeRecord[] = [
  {
    id: "ep-01",
    number: 1,
    slug: "the-future-of-creativity-in-a-digital-world",
    title: "The Future of Creativity in a Digital World",
    displayTitle: "The Future of Creativity in a Digital World",
    durationLabel: "4hr 12min",
    durationSeconds: null,
    listingSpeaker: "Edward Clarke",
    detailSpeaker: "America Rowland",
    coverAsset: ASSETS.ep01Cover,
    coverAlt: "Smiling man with blue headphones speaking into a podcast microphone in a cyan studio",
    detailBannerAsset: ASSETS.ep01Banner,
    audioSource: null,
    videoSource: null,
    sections: SHARED_REFERENCE_SECTIONS,
    relatedEpisodeIds: ["ep-02", "ep-03"],
    order: 1,
    referenceOnly: true,
    verificationStatus: "VERIFIED",
  },
  {
    id: "ep-02",
    number: 2,
    slug: "building-ideas-into-successful-businesses",
    title: "Building Ideas Into Successful Businesses",
    displayTitle: "Building Ideas Into Successful Businesses",
    durationLabel: "3hr 12min",
    durationSeconds: null,
    listingSpeaker: "Daniel Thomas",
    detailSpeaker: "Billy Vasquez",
    coverAsset: ASSETS.ep02Cover,
    coverAlt: "Smiling man wearing glasses and black headphones in a purple-lit brick studio",
    detailBannerAsset: ASSETS.ep02Banner,
    audioSource: null,
    videoSource: null,
    sections: SHARED_REFERENCE_SECTIONS,
    relatedEpisodeIds: ["ep-01", "ep-03"],
    order: 2,
    referenceOnly: true,
    verificationStatus: "VERIFIED",
  },
  {
    id: "ep-03",
    number: 3,
    slug: "lessons-from-failure-growth-and-success",
    title: "Lessons From Failure, Growth, and Success",
    displayTitle: "Lessons From Failure, Growth, and Success",
    durationLabel: "2hr 22min",
    durationSeconds: null,
    listingSpeaker: "Lucas Martin",
    detailSpeaker: "Nicolas Barlow",
    coverAsset: ASSETS.ep03Cover,
    coverAlt: "Smiling man in white t-shirt with headphones speaking at a wooden studio table",
    detailBannerAsset: ASSETS.ep03Banner,
    audioSource: null,
    videoSource: null,
    sections: SHARED_REFERENCE_SECTIONS,
    relatedEpisodeIds: ["ep-01", "ep-02"],
    order: 3,
    referenceOnly: true,
    verificationStatus: "VERIFIED",
  },
  {
    id: "ep-04",
    number: 4,
    slug: "finding-purpose-through-creativity-and-passion",
    title: "Finding Purpose Through Creativity and Passion",
    displayTitle: "Finding Purpose Through Creativity and Passion",
    durationLabel: "3hr 22min",
    durationSeconds: null,
    listingSpeaker: "William Henry",
    detailSpeaker: "Nicolas Barlow",
    coverAsset: ASSETS.ep04Cover,
    coverAlt: "Young host with green headphones and mustard overshirt speaking into a desk mic",
    detailBannerAsset: ASSETS.ep04Banner,
    audioSource: null,
    videoSource: null,
    sections: SHARED_REFERENCE_SECTIONS,
    relatedEpisodeIds: ["ep-01", "ep-02"],
    order: 4,
    referenceOnly: true,
    verificationStatus: "VERIFIED",
  },
  {
    id: "ep-05",
    number: 5,
    slug: "the-mindset-behind-meaningful-achievements",
    title: "The Mindset Behind Meaningful Achievements",
    displayTitle: "The Mindset Behind Meaningful Achievements",
    durationLabel: "1hr 22min",
    durationSeconds: null,
    listingSpeaker: "Amelia Rose",
    detailSpeaker: "Nicolas Barlow",
    coverAsset: ASSETS.ep05Cover,
    coverAlt: "Woman with black headphones and denim jacket recording in a blue studio",
    detailBannerAsset: ASSETS.ep05Banner,
    audioSource: null,
    videoSource: null,
    sections: SHARED_REFERENCE_SECTIONS,
    relatedEpisodeIds: ["ep-01", "ep-02"],
    order: 5,
    referenceOnly: true,
    verificationStatus: "VERIFIED",
  },
];

export function getEpisodeBySlug(slug: string): EpisodeRecord | undefined {
  return EPISODES.find((ep) => ep.slug === slug);
}
