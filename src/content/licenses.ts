export interface LicenseCardData {
  number: string;
  title: string;
  paragraphs: Array<{
    text: string;
    links?: Array<{ label: string; href: string }>;
  }>;
}

export const LICENSES_INTRO =
  "Podlux is built with assets that are free for personal and commercial use. Below is a full breakdown of every resource used across the template.";

export const LICENSES_CARDS: LicenseCardData[] = [
  {
    number: "01",
    title: "Fonts",
    paragraphs: [
      {
        text: "The fonts used in this Webflow template are Manrope and BBH Hegarty, typefaces provided through Google Fonts. Both fonts are licensed under the SIL Open Font License (OFL).",
        links: [
          {
            label: "SIL Open Font License (OFL)",
            href: "https://openfontlicense.org/",
          },
        ],
      },
    ],
  },
  {
    number: "02",
    title: "Images",
    paragraphs: [
      {
        text: 'Stock photos: all other images — the podcast studio and recording scenes, episode images and episode guest photos — are stock photos from Freepik (credited as "Designed by Freepik" in the footer), free for personal and commercial use under the Freepik License.',
        links: [
          {
            label: "Freepik License.",
            href: "https://www.magnific.com/ai/docs/licenses-attribution",
          },
        ],
      },
      {
        text: 'AI-generated images: the portrait photos on plain light backgrounds — the host photos (Home "Meet the Team" and Host page), the testimonial photos (Home and About) and the portrait photos on blog post pages — are AI-generated images from Lummi (lummi.ai), free for personal and commercial use under the Lummi License.',
        links: [
          {
            label: "Lummi License.",
            href: "https://www.lummi.ai/terms",
          },
        ],
      },
    ],
  },
  {
    number: "03",
    title: "Icons",
    paragraphs: [
      {
        text: "Icons in the Podlux Webflow Template are either custom-designed for this template or come from open-source icon libraries: MingCute Icons (Apache License 2.0), Heroicons (MIT License) and Meteor Icons by zkreations (MIT License). All are free for personal and commercial use. View icon licenses on Iconify.",
        links: [
          {
            label: "View icon licenses on Iconify.",
            href: "https://icon-sets.iconify.design/",
          },
        ],
      },
    ],
  },
  {
    number: "04",
    title: "Background Video",
    paragraphs: [
      {
        text: "The background video is sourced from Pexels and is used under the Pexels License.",
      },
      {
        text: "Source: Man Talking in the Microphone While Using Laptop",
        links: [
          {
            label: "Man Talking in the Microphone While Using Laptop",
            href: "https://www.pexels.com/video/man-talking-in-the-microphone-while-using-laptop-8068263/",
          },
        ],
      },
      {
        text: "License: Pexels License",
        links: [
          {
            label: "Pexels License",
            href: "https://www.pexels.com/terms-of-service/",
          },
        ],
      },
    ],
  },
];
