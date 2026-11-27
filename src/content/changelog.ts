export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  items: string[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "V1.2",
    date: "Nov 10, 2026",
    title: "New Inner Pages",
    description: "Added a full set of utility pages so the template is ready to launch.",
    items: [
      "Style Guide page with colors, type scale and components",
      "License page covering fonts, images and icons",
      "Custom 404 and Password Protection pages",
      "This Changelog page",
    ],
  },
  {
    version: "V1.1",
    date: "Oct 2026",
    title: "Improvements & Fixes",
    description: "Polish across the homepage based on early feedback.",
    items: [
      "Refined episode cards and hover states",
      "Improved pricing section spacing",
      "Fixed navigation alignment on tablet",
    ],
  },
  {
    version: "V1.0",
    date: "Sep 2026",
    title: "Initial Release",
    description: "Podlux launched with a bold, broadcast-inspired homepage.",
    items: [
      "Hero, latest episodes and featured podcast sections",
      "Hosts, pricing, reviews and FAQ sections",
      "Newsletter signup and footer",
    ],
  },
];
