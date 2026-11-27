import { ASSETS } from "@/lib/assets";

export const GALLERY_CONTENT = {
  label: "Our gallery",
  statementPrefix: "Explore Our Favorite Podcast Moments and ",
  statementSuffix:
    "Get a Behind-the-Scenes Look at the Journey Behind Every Conversation.",
  ctaLabel: "Learn More",
  ctaHref: "/about",
  images: [
    {
      id: "gallery-01",
      position: "one" as const,
      asset: ASSETS.gallery01,
      width: 187,
      height: 187,
      alt: "Two people wearing headphones, smiling and talking into microphones while recording a podcast at a table",
    },
    {
      id: "gallery-02",
      position: "two" as const,
      asset: ASSETS.gallery02,
      width: 236,
      height: 236,
      alt: "Two men with headphones conversing at a table with microphones under warm purple lighting",
    },
    {
      id: "gallery-03",
      position: "three" as const,
      asset: ASSETS.gallery03,
      width: 236,
      height: 236,
      alt: "Woman with red hair speaking into a studio microphone while a co-host listens attentively",
    },
    {
      id: "gallery-04",
      position: "four" as const,
      asset: ASSETS.gallery04,
      width: 187,
      height: 187,
      alt: "Smiling man wearing glasses and a denim jacket speaking into a microphone in a purple-lit studio",
    },
  ],
};

export const TICKER_TOPICS = [
  "Listening Hub",
  "Voice Podcasts",
  "Spoken Stories",
  "Digital Podcasts",
  "Audio Podcasts",
];

export const GIANT_MARQUEE_ROWS = [
  {
    id: "row-1",
    direction: "left" as const,
    icon: ASSETS.giantMarqueeSound,
    items: ["Next Chapter", "EchoCast"],
  },
  {
    id: "row-2",
    direction: "right" as const,
    icon: ASSETS.musicNoteOrange,
    items: ["The Thought Lab", "EchoCast"],
  },
  {
    id: "row-3",
    direction: "left" as const,
    icon: ASSETS.giantMarqueeSound,
    items: ["EchoCast", "Next Chapter"],
  },
  {
    id: "row-4",
    direction: "right" as const,
    icon: ASSETS.musicNoteOrange,
    items: ["VeraVoice", "Vision Talks"],
  },
];
