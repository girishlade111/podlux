import { ASSETS } from "@/lib/assets";

export interface ArticleBlock {
  type: "h2" | "p" | "blockquote" | "image";
  content: string;
  alt?: string;
}

export interface ArticleRecord {
  id: string;
  slug: string;
  listingTitle: string;
  documentTitle: string;
  detailHeading: string;
  category: string;
  publishedAt: string;
  coverAsset: string;
  coverAlt: string;
  bannerAsset: string;
  storyteller: {
    name: string;
    role: string;
    portraitAsset: string;
  };
  introduction: string;
  blocks: ArticleBlock[];
  order: number;
  ctaLabel: string;
  verificationStatus: "VERIFIED";
}

const SHARED_INTRO =
  "We empower them to explore and stay inspired as they have create to the worlds most powerful user of allexperience. Our brand is bold, energetic, forward thinking, and aspirational culture of design.";

export const ARTICLES: ArticleRecord[] = [
  {
    id: "blog-01",
    slug: "what-weve-learned-along-the-way",
    listingTitle: "The Power of a New Perspective",
    documentTitle: "The Power of a New Perspective",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Creativity",
    publishedAt: "November 10, 2026",
    coverAsset: ASSETS.blog01Cover,
    coverAlt: "Two hosts in white shirts recording across a sunlit studio table",
    bannerAsset: ASSETS.blog01Banner,
    storyteller: {
      name: "Lucas Martin",
      role: "Marketing Director",
      portraitAsset: ASSETS.blog01Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "Why Is Changing Your Perspective Important?" },
      {
        type: "p",
        content:
          "Changing your perspective can completely transform the way you understand the world around you. In this episode of our podcast, we explore how different viewpoints influence our decisions, relationships, and personal growth. We discuss practical ways to challenge old beliefs, embrace new ideas, and develop a mindset that allows us to see opportunities beyond everyday limitations.",
      },
      { type: "h2", content: "Seeing Things From a Different Angle" },
      {
        type: "p",
        content:
          "Sometimes, the biggest obstacle is not the situation itself but the way we choose to look at it. A different perspective can help us understand problems more clearly, recognize hidden opportunities, and make better decisions. Being open to different opinions also allows us to learn from experiences beyond our own.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "The Importance of an Open Mind" },
      {
        type: "p",
        content:
          "An open mind encourages curiosity, understanding, and continuous learning. Instead of immediately rejecting unfamiliar ideas, taking time to explore different viewpoints can expand our knowledge and improve the way we communicate with others.",
      },
      {
        type: "blockquote",
        content: "“The real voyage of discovery consists not in seeking new landscapes, but in having new eyes.”",
      },
      { type: "h2", content: "Creating Meaningful Change" },
      {
        type: "p",
        content:
          "A simple shift in perspective can change how we respond to challenges and approach opportunities. By questioning assumptions and remaining willing to learn, we can develop a healthier mindset and create more meaningful experiences in life.",
      },
    ],
    order: 1,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
  {
    id: "blog-02",
    slug: "ideas-that-can-change-your-perspective",
    listingTitle: "How Can Small Ideas Create Big Changes?",
    documentTitle: "How Can Small Ideas Create Big Changes?",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Technology",
    publishedAt: "November 9, 2026",
    coverAsset: ASSETS.blog02Cover,
    coverAlt: "Host wearing blue headphones speaking into studio microphone",
    bannerAsset: ASSETS.blog02Banner,
    storyteller: {
      name: "Emma Watson",
      role: "Creative Director",
      portraitAsset: ASSETS.blog02Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "Small Ideas, Big Changes" },
      {
        type: "p",
        content:
          "In this episode of our podcast, we explore how small ideas can lead to extraordinary changes in our everyday lives. Sometimes, the simplest thoughts can inspire meaningful actions and create opportunities we never imagined. We discuss how taking small steps, staying consistent, and embracing new possibilities can gradually transform the way we think, work, and live.",
      },
      { type: "h2", content: "The Power of Small Beginnings" },
      {
        type: "p",
        content:
          "Every significant achievement starts with a simple idea. Whether it's learning a new skill, starting a business, or improving a daily routine, small actions create the foundation for long-term success. Instead of waiting for the perfect moment, taking the first step can make all the difference.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "Consistency Turns Ideas Into Reality" },
      {
        type: "p",
        content:
          "Having a great idea is only the beginning. Real progress comes from consistently putting those ideas into action. Developing positive habits, learning from mistakes, and staying committed to your goals can help turn even the smallest ideas into meaningful achievements.",
      },
      {
        type: "blockquote",
        content: "“Great things are done by a series of small things brought together.”",
      },
      { type: "h2", content: "Building a Future Through Simple Actions" },
      {
        type: "p",
        content:
          "Small decisions made today can shape the opportunities we experience tomorrow. By staying curious, taking action, and remaining open to new possibilities, we can create lasting changes that positively influence our future.",
      },
    ],
    order: 2,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
  {
    id: "blog-03",
    slug: "building-a-podcast-people-remember",
    listingTitle: "Turning Challenges Into Opportunities",
    documentTitle: "Turning Challenges Into Opportunities",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Business",
    publishedAt: "November 10, 2026",
    coverAsset: ASSETS.blog03Cover,
    coverAlt: "Two women with headphones conversing at a podcast desk",
    bannerAsset: ASSETS.blog03Banner,
    storyteller: {
      name: "Isabella Jane",
      role: "Brand Strategist",
      portraitAsset: ASSETS.blog03Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "How Can You Turn Challenges Into Opportunities?" },
      {
        type: "p",
        content:
          "Every challenge brings an opportunity to learn, adapt, and grow stronger. In this episode of our podcast, we explore how difficult moments can become stepping stones toward personal and professional success. We discuss mindset shifts, real-world strategies, and how overcoming obstacles helps build resilience and confidence.",
      },
      { type: "h2", content: "Learning Through Difficulty" },
      {
        type: "p",
        content:
          "Challenges often push us outside our comfort zones and force us to see things differently. Instead of viewing setbacks as failures, looking for the lesson within each obstacle helps transform uncertainty into practical growth.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "Developing Resilience and Confidence" },
      {
        type: "p",
        content:
          "Resilience grows each time we navigate difficulty with patience and determination. Over time, facing challenges strengthens our decision-making, clarifies our priorities, and prepares us for larger opportunities ahead.",
      },
      {
        type: "blockquote",
        content: "“In the middle of difficulty lies opportunity.”",
      },
      { type: "h2", content: "Moving Forward With Purpose" },
      {
        type: "p",
        content:
          "Every setback carries the potential for renewal. When we focus on solutions rather than limitations, challenges become catalysts for meaningful progress.",
      },
    ],
    order: 3,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
  {
    id: "blog-04",
    slug: "behind-the-scenes-of-our-podcast",
    listingTitle: "The Power of Creativity in Personal Growth",
    documentTitle: "The Power of Creativity in Personal Growth",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Guest Stories",
    publishedAt: "November 11, 2026",
    coverAsset: ASSETS.blog04Cover,
    coverAlt: "Empty podcast recording desk with microphones under blue and purple studio lights",
    bannerAsset: ASSETS.blog04Banner,
    storyteller: {
      name: "Lily Harper",
      role: "Digital Marketing Manager",
      portraitAsset: ASSETS.blog04Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "What Role Does Creativity Play in Personal Growth?" },
      {
        type: "p",
        content:
          "Creativity is more than simply producing something new; it is a way of thinking that helps us discover different possibilities. In this episode of our podcast, we explore how creative thinking can improve problem-solving, encourage innovation, and support personal development. We discuss practical ways to develop creative habits, explore new ideas, and approach everyday situations with curiosity and imagination.",
      },
      { type: "h2", content: "Thinking Beyond Limitations" },
      {
        type: "p",
        content:
          "Creative thinking allows us to look beyond traditional solutions and discover alternative ways to approach problems. Whether in business, education, or everyday life, exploring different possibilities can help us find better solutions and make more informed decisions.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "Curiosity Encourages Innovation" },
      {
        type: "p",
        content:
          "Curiosity plays an important role in developing creativity. Asking questions, exploring unfamiliar subjects, and learning from different experiences can inspire fresh ideas. The more we explore, the more opportunities we discover to improve our thinking and abilities.",
      },
      {
        type: "blockquote",
        content: '"Creativity is intelligence having fun."',
      },
      { type: "h2", content: "Making Creativity a Daily Habit" },
      {
        type: "p",
        content:
          "Creativity grows through practice and exploration. By making time for new experiences, experimenting with different approaches, and staying open to inspiration, we can develop skills that support continuous personal and professional growth.",
      },
    ],
    order: 4,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
  {
    id: "blog-05",
    slug: "lessons-from-our-most-inspiring-guests",
    listingTitle: "How Daily Habits Shape Your Future",
    documentTitle: "How Daily Habits Shape Your Future",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Behind the Scenes",
    publishedAt: "November 10, 2026",
    coverAsset: ASSETS.blog05Cover,
    coverAlt: "Dark moody recording desk with microphone stand, laptop, and green light",
    bannerAsset: ASSETS.blog05Banner,
    storyteller: {
      name: "Oscar Miller",
      role: "Social Media Manager",
      portraitAsset: ASSETS.blog05Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "How Can Daily Habits Shape Your Future?" },
      {
        type: "p",
        content:
          "Our daily habits play an important role in shaping the person we become and the future we create. In this episode of our podcast, we explore how consistent routines and intentional decisions can influence long-term success. We discuss practical strategies for building positive habits, managing time effectively, and staying focused on meaningful goals. From improving productivity to creating a healthier lifestyle, we break down how small daily actions can produce lasting results.",
      },
      { type: "h2", content: "Small Habits Create Lasting Results" },
      {
        type: "p",
        content:
          "Big changes do not always require dramatic actions. Simple activities such as reading regularly, exercising, planning your day, and learning something new can gradually improve different areas of life. The key is to start small and remain consistent.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "Discipline Makes Progress Possible" },
      {
        type: "p",
        content:
          "Motivation can change from day to day, but discipline helps us stay committed to our goals. Creating a realistic routine and following it consistently can make difficult tasks easier and help us maintain steady progress even when motivation is low.",
      },
      {
        type: "blockquote",
        content: '"We are what we repeatedly do. Excellence, then, is not an act, but a habit."',
      },
      { type: "h2", content: "Building the Future You Want" },
      {
        type: "p",
        content:
          "The choices we make every day contribute to our long-term direction. By developing positive routines, avoiding unnecessary distractions, and focusing on continuous improvement, we can gradually build a future that reflects our goals and values.",
      },
    ],
    order: 5,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
  {
    id: "blog-06",
    slug: "the-power-of-meaningful-conversations",
    listingTitle: "The Power of a Positive Mindset",
    documentTitle: "The Power of a Positive Mindset",
    detailHeading: "The Power of Meaningful Conversations.",
    category: "Podcast News",
    publishedAt: "November 11, 2026",
    coverAsset: ASSETS.blog06Cover,
    coverAlt: "Bearded speaker and host recording in a purple-lit studio",
    bannerAsset: ASSETS.blog06Banner,
    storyteller: {
      name: "Arthur Bennett",
      role: "Brand Strategist",
      portraitAsset: ASSETS.blog06Author,
    },
    introduction: SHARED_INTRO,
    blocks: [
      { type: "h2", content: "How Can You Develop a More Positive Mindset?" },
      {
        type: "p",
        content:
          "A positive mindset can change the way we experience challenges, opportunities, and everyday situations. In this episode of our podcast, we explore practical techniques for developing a healthier and more optimistic approach to life. We discuss the importance of self-awareness, gratitude, positive thinking, and emotional resilience. From managing negative thoughts to building self-confidence, we break down the habits that can help create a stronger mindset and a more fulfilling life.",
      },
      { type: "h2", content: "Understanding the Power of Positive Thinking" },
      {
        type: "p",
        content:
          "The way we think influences how we respond to different situations. Positive thinking does not mean ignoring problems or pretending everything is perfect. Instead, it means approaching difficulties with a balanced mindset and believing that improvement is always possible.",
      },
      { type: "image", content: ASSETS.blogInlineRichImg, alt: "Host recording in dark studio" },
      { type: "h2", content: "Gratitude Creates a Better Outlook" },
      {
        type: "p",
        content:
          "Practicing gratitude helps us recognize the positive things we often overlook. Taking time to appreciate small achievements, meaningful relationships, and everyday experiences can improve our outlook and encourage a healthier relationship with ourselves and others.",
      },
      {
        type: "p",
        content: '"Your mind is a powerful thing. When you fill it with positive thoughts, your life will start to change."',
      },
      { type: "h2", content: "Developing a Stronger Mindset" },
      {
        type: "p",
        content:
          "Building a positive mindset takes patience and consistent effort. By practicing self-awareness, surrounding ourselves with supportive people, and focusing on what we can control, we can develop the confidence and resilience needed to navigate life's challenges.",
      },
    ],
    order: 6,
    ctaLabel: "Book a Call",
    verificationStatus: "VERIFIED",
  },
];

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
