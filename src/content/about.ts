import { ASSETS } from "@/lib/assets";

export const ABOUT_CONTENT = {
  heroTitle: "About Us",
  heroCtaLabel: "Contact Us",
  heroCtaHref: "/contact",
  heroSplitStatement: "Inspiring Minds Through Stories That Matter.",
  heroSplitQuote:
    "\"They didn’t just say ‘yes’ — they asked the right questions. That kind of engagement set the tone for everything that followed. We’ve grown stronger with them at the table.\"",
  heroBannerAsset: ASSETS.aboutBannerStudio,
  heroBannerAlt:
    "Two people wearing headphones sitting across from each other in a recording studio with microphones under purple lighting",
  introLabel: "About Us",
  introStatement:
    "Discover the Inspiring Story Behind Our Podcast and the Passion That Drives Every Conversation We Share With Listeners Around the World.",
  statsCards: [
    {
      id: "stat-episodes",
      label: "Episodes Published",
      target: 150,
      suffix: "+",
      displayValue: "150+",
      description: "Loved by Listeners Everywhere, Bringing Joy",
      iconAsset: ASSETS.statEpisodesIcon,
    },
    {
      id: "stat-listeners",
      label: "Monthly Listeners",
      target: 50,
      suffix: "K+",
      displayValue: "50K+",
      description: "Engaging Over 50,000 Monthly Listeners",
      iconAsset: ASSETS.statListenersIcon,
    },
    {
      id: "stat-guests",
      label: "Amazing Guests",
      target: 80,
      suffix: "+",
      displayValue: "80+",
      description: "With Over 80 Awesome Guests Sharing Their Stories",
      iconAsset: ASSETS.statGuestsIcon,
    },
  ],
  whyLabel: "Our features",
  whyHeading: "Why We Podcast",
  whyCards: [
    {
      id: "why-01",
      title: "Stream Without Limits",
      description:
        "Listen anytime, anywhere with unlimited access to every episode, bonus content, and our full back catalog.",
      iconAsset: ASSETS.featureAward,
    },
    {
      id: "why-02",
      title: "Get Episode Notifications",
      description:
        "Stay in the loop with instant alerts when fresh episodes, bonus conversations, and guest drops go live.",
      iconAsset: ASSETS.featureShield,
    },
    {
      id: "why-03",
      title: "Crystal-Clear Audio",
      description:
        "Every episode is mixed and mastered for broadcast clarity, delivering warm studio sound on every device.",
      iconAsset: ASSETS.featureUsers,
    },
  ],
  journeyLabel: "Our Journey",
  journeyHeading: "Create & Inspire",
  journeyTabs: [
    {
      id: "mission",
      label: "Our Mission",
      title: "Our Mission",
      paragraphs: [
        "Our mission is to create engaging podcasts that inspire listeners, share meaningful stories, and spark curiosity through authentic conversations.",
        "We aim to empower creators, amplify diverse voices, and build lasting connections by making every listening experience valuable and memorable.",
      ],
      imageAsset: ASSETS.journeyMissionImg,
      imageAlt: "Host wearing blue headphones speaking into a microphone while holding a white mug",
    },
    {
      id: "vision",
      label: "Our Vision",
      title: "Our Vision",
      paragraphs: [
        "Our vision is to become a leading podcast platform where diverse voices, creative ideas, and inspiring stories reach audiences around the world.",
        "We aspire to build a connected community where meaningful conversations spark curiosity, encourage creativity, and make a lasting impact.",
      ],
      imageAsset: ASSETS.journeyVisionImg,
      imageAlt: "Bearded host and guest recording a podcast across a studio table",
    },
  ],
  testimonialSectionHeading: "Explore Our Latest Podcast Episodes and Stories.",
};
