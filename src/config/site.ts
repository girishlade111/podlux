export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: "Podlux",
  description:
    "Start your podcast journey with Podlux, a modern website template designed to feature episodes, introduce hosts, and create meaningful listener connections.",
  mode: (process.env.NEXT_PUBLIC_PODLUX_MODE ?? "reference") as "reference" | "production",
  headerNav: [
    { label: "About us", href: "/about" },
    { label: "Podcasts", href: "/episodes" },
    { label: "Host", href: "/host" },
    { label: "Pricing", href: "/price" },
    { label: "Blog", href: "/blog" },
  ] satisfies NavItem[],
  headerCta: {
    label: "Book a Call",
    href: "/contact",
  },
  footerMainPages: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Podcasts", href: "/episodes" },
    { label: "Host", href: "/host" },
    { label: "Instructions", href: "/instructions" },
  ] satisfies NavItem[],
  footerOtherPages: [
    { label: "Style Guide", href: "/style-guide" },
    { label: "License", href: "/licenses" },
    { label: "Changelog", href: "/changelog" },
    { label: "Password Protection", href: "/401" },
    { label: "404", href: "/404" },
  ] satisfies NavItem[],
  contactInfo: {
    email: "info@podlux.com",
    phoneDisplay: "(121) 568 5368",
    phoneHref: "tel:(121)5685368",
  },
  socialLinks: [
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Twitter", href: "https://twitter.com" },
  ],
  attribution: {
    studioName: "Flowgen Studio",
    studioHref: "https://flowgenstudio.framer.ai/",
    platformName: "Webflow",
    platformHref: "https://webflow.com",
    imagesCredit: "Freepik",
    imagesHref: "https://www.freepik.com",
  },
};
