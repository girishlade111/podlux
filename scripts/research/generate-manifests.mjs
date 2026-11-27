import fs from "node:fs";
import path from "node:path";

const MANIFEST_DIR = path.join(process.cwd(), "research", "manifests");
fs.mkdirSync(MANIFEST_DIR, { recursive: true });

const routes = [
  { id: "home", localPath: "/", referenceUrl: "https://podlux.webflow.io/", pageType: "marketing", httpStatus: 200 },
  { id: "about", localPath: "/about", referenceUrl: "https://podlux.webflow.io/about", pageType: "marketing", httpStatus: 200 },
  { id: "episodes-index", localPath: "/episodes", referenceUrl: "https://podlux.webflow.io/episodes", pageType: "collection-index", httpStatus: 200 },
  { id: "host", localPath: "/host", referenceUrl: "https://podlux.webflow.io/host", pageType: "marketing", httpStatus: 200 },
  { id: "price", localPath: "/price", referenceUrl: "https://podlux.webflow.io/price", pageType: "marketing", httpStatus: 200 },
  { id: "blog-index", localPath: "/blog", referenceUrl: "https://podlux.webflow.io/blog", pageType: "collection-index", httpStatus: 200 },
  { id: "contact", localPath: "/contact", referenceUrl: "https://podlux.webflow.io/contact", pageType: "form", httpStatus: 200 },
  { id: "instructions", localPath: "/instructions", referenceUrl: "https://podlux.webflow.io/instructions", pageType: "documentation", httpStatus: 200 },
  { id: "style-guide", localPath: "/style-guide", referenceUrl: "https://podlux.webflow.io/style-guide", pageType: "documentation", httpStatus: 200 },
  { id: "licenses", localPath: "/licenses", referenceUrl: "https://podlux.webflow.io/licenses", pageType: "documentation", httpStatus: 200 },
  { id: "changelog", localPath: "/changelog", referenceUrl: "https://podlux.webflow.io/changelog", pageType: "documentation", httpStatus: 200 },
  { id: "401", localPath: "/401", referenceUrl: "https://podlux.webflow.io/401", pageType: "utility", httpStatus: 200 },
  { id: "404", localPath: "/404", referenceUrl: "https://podlux.webflow.io/404", pageType: "utility", httpStatus: 200 },
  { id: "ep-01", localPath: "/episode/the-future-of-creativity-in-a-digital-world", referenceUrl: "https://podlux.webflow.io/episode/the-future-of-creativity-in-a-digital-world", pageType: "episode-detail", httpStatus: 200 },
  { id: "ep-02", localPath: "/episode/building-ideas-into-successful-businesses", referenceUrl: "https://podlux.webflow.io/episode/building-ideas-into-successful-businesses", pageType: "episode-detail", httpStatus: 200 },
  { id: "ep-03", localPath: "/episode/lessons-from-failure-growth-and-success", referenceUrl: "https://podlux.webflow.io/episode/lessons-from-failure-growth-and-success", pageType: "episode-detail", httpStatus: 200 },
  { id: "ep-04", localPath: "/episode/finding-purpose-through-creativity-and-passion", referenceUrl: "https://podlux.webflow.io/episode/finding-purpose-through-creativity-and-passion", pageType: "episode-detail", httpStatus: 200 },
  { id: "ep-05", localPath: "/episode/the-mindset-behind-meaningful-achievements", referenceUrl: "https://podlux.webflow.io/episode/the-mindset-behind-meaningful-achievements", pageType: "episode-detail", httpStatus: 200 },
  { id: "blog-01", localPath: "/blog/what-weve-learned-along-the-way", referenceUrl: "https://podlux.webflow.io/blog/what-weve-learned-along-the-way", pageType: "blog-detail", httpStatus: 200 },
  { id: "blog-02", localPath: "/blog/ideas-that-can-change-your-perspective", referenceUrl: "https://podlux.webflow.io/blog/ideas-that-can-change-your-perspective", pageType: "blog-detail", httpStatus: 200 },
  { id: "blog-03", localPath: "/blog/building-a-podcast-people-remember", referenceUrl: "https://podlux.webflow.io/blog/building-a-podcast-people-remember", pageType: "blog-detail", httpStatus: 200 },
  { id: "blog-04", localPath: "/blog/behind-the-scenes-of-our-podcast", referenceUrl: "https://podlux.webflow.io/blog/behind-the-scenes-of-our-podcast", pageType: "blog-detail", httpStatus: 200 },
  { id: "blog-05", localPath: "/blog/lessons-from-our-most-inspiring-guests", referenceUrl: "https://podlux.webflow.io/blog/lessons-from-our-most-inspiring-guests", pageType: "blog-detail", httpStatus: 200 },
  { id: "blog-06", localPath: "/blog/the-power-of-meaningful-conversations", referenceUrl: "https://podlux.webflow.io/blog/the-power-of-meaningful-conversations", pageType: "blog-detail", httpStatus: 200 },
];

const discrepancies = [
  { id: "disc-01", area: "Marketplace vs URLs", finding: "Official Marketplace lists 15 pages; 24 live navigable URLs verified (13 static + 5 episodes + 6 blogs).", status: "VERIFIED" },
  { id: "disc-02", area: "License Fonts", finding: "License page names Manrope and BBH Hegarty; Style Guide also names Geist and Alfa Slab One (wordmarks delivered as SVGs/WebP).", status: "VERIFIED" },
  { id: "disc-03", area: "Host Index", finding: "Host cards 04, 05, 06 all display '.04' on podlux.webflow.io/host.", status: "VERIFIED" },
  { id: "disc-04", area: "Episode Speakers", finding: "Listing cards show Edward Clarke, Daniel Thomas, Lucas Martin, William Henry, Amelia Rose; detail pages show America Rowland, Billy Vasquez, and Nicolas Barlow.", status: "VERIFIED" },
  { id: "disc-05", area: "Episode Body Copy", finding: "All 5 episode detail pages share identical 'Building a brand people trust' placeholder rich text.", status: "VERIFIED" },
  { id: "disc-06", area: "Audio Playback", finding: "Play Episode links route to /episode/[slug]; zero <audio> elements or media stream URLs exist on reference site.", status: "VERIFIED" },
  { id: "disc-07", area: "Blog CTA & Slugs", finding: "Blog card buttons read 'Book a Call' and navigate to /blog/[slug]; legacy slugs differ from card titles, and all 6 blog detail H1 headings display 'The Power of Meaningful Conversations.'", status: "VERIFIED" },
  { id: "disc-08", area: "Pricing Page Label", finding: "/price displays 'Recent Episodes' as its top section label instead of 'Pricing'.", status: "VERIFIED" },
  { id: "disc-09", area: "Newsletter Success Copy", finding: "Newsletter success box text reads 'Thank you for contacting us. We’ll get back to you shortly.'", status: "VERIFIED" },
  { id: "disc-10", area: "FAQ Claims", finding: "FAQ references Google Podcasts (legacy) and a guest application form on /host not present in DOM.", status: "VERIFIED" },
];

const animations = [
  { id: "anim-lenis", name: "Lenis Smooth Scroll", technology: "Lenis 1.3.20 + ScrollTrigger", durationMs: 1500, easing: "(t) => 1 - Math.pow(1 - t, 3)", status: "VERIFIED" },
  { id: "anim-counter", name: "Statistics Counter", technology: "GSAP + ScrollTrigger", selector: ".counter", durationMs: 3000, easing: "power2.out", scrollStart: "top 85%", status: "VERIFIED" },
  { id: "anim-featured", name: "Featured Podcast Tab Change", technology: "GSAP Timeline", durationMs: 700, easing: "power3.out", imageFadeMs: 350, numberFadeMs: 300, status: "VERIFIED" },
  { id: "anim-hero-wave", name: "Hero Waveform Marquee", technology: "GSAP", durationMs: 28000, repeat: -1, status: "BROWSER-MEASURED" },
  { id: "anim-ticker", name: "Broadcast Topic Ticker", technology: "GSAP", durationMs: 24000, repeat: -1, status: "BROWSER-MEASURED" },
  { id: "anim-giant-marquee", name: "Giant 4-Row Typography Marquee", technology: "GSAP", durationMs: 28000, repeat: -1, status: "BROWSER-MEASURED" },
  { id: "anim-episode-carousel", name: "Homepage Episode Carousel", technology: "GSAP", durationMs: 42000, repeat: -1, status: "BROWSER-MEASURED" },
  { id: "anim-gallery", name: "Floating Gallery Entrance", technology: "GSAP + ScrollTrigger", durationMs: 1000, scrollStart: "top 80%", status: "BROWSER-MEASURED" },
];

const assetRights = [
  { assetGroup: "Fonts (Manrope, BBH Hegarty, Alfa Slab One)", licenseName: "SIL Open Font License 1.1", licenseUrl: "https://openfontlicense.org/", verificationStatus: "VERIFIED" },
  { assetGroup: "Studio & Episode Photography", licenseName: "Freepik License (Attribution: Designed by Freepik)", licenseUrl: "https://www.magnific.com/ai/docs/licenses-attribution", verificationStatus: "VERIFIED" },
  { assetGroup: "Host, Testimonial & Storyteller Portraits", licenseName: "Lummi AI License", licenseUrl: "https://www.lummi.ai/terms", verificationStatus: "VERIFIED" },
  { assetGroup: "Background Studio Video", licenseName: "Pexels License (ID 8068263)", licenseUrl: "https://www.pexels.com/video/man-talking-in-the-microphone-while-using-laptop-8068263/", verificationStatus: "VERIFIED" },
  { assetGroup: "Icons (MingCute, Heroicons, Meteor, Custom)", licenseName: "Apache 2.0 / MIT / Template", licenseUrl: "https://icon-sets.iconify.design/", verificationStatus: "VERIFIED" },
];

const componentAssets = {
  MarketingHeader: ["logoPurple"],
  SiteFooter: ["logoFooterWhite", "footerBg"],
  PodcastHero: ["heroWaveform", "heroStarIcon", "heroPurpleOutline", "heroMicrophone", "musicNotePurple", "musicNoteOrange"],
  BroadcastTicker: ["tickerSoundIcon"],
  GiantTypographyMarquee: ["giantMarqueeSound", "musicNoteOrange"],
  BackgroundPodcastVideo: ["videoMp4", "videoWebm", "videoPoster", "videoPauseIcon", "videoPlayIcon"],
  EpisodeCard: ["epSoundWhite", "epChevrons", "epClock", "epMicSmall", "epWatermarkMic", "listenMarks", "ep01Cover..ep05Cover"],
  FloatingPodcastGallery: ["gallery01..gallery04"],
  FeaturedPodcastShowcase: ["featuredBgGrid", "featuredMain01..03", "featuredSupport01..03"],
  HostCard: ["hostCardBgRays", "host01..host06"],
  PricingSection: ["pricingSparkle", "pricingCheck", "pricingCross"],
  ListenerReviewCarousel: ["reviewStar", "reviewQuote", "arrowLeft", "arrowRight", "homeReview01..04"],
  AboutReviewCarousel: ["reviewStar", "reviewQuote", "arrowLeft", "arrowRight", "aboutReview01..06"],
  FAQSection: ["faqArrow"],
  NewsletterPanel: ["musicNotePurple", "musicNoteOrange"],
  PasswordProtectionCard: ["lock401"],
};

fs.writeFileSync(path.join(MANIFEST_DIR, "routes.json"), JSON.stringify(routes, null, 2));
fs.writeFileSync(path.join(MANIFEST_DIR, "content-discrepancies.json"), JSON.stringify(discrepancies, null, 2));
fs.writeFileSync(path.join(MANIFEST_DIR, "animations.json"), JSON.stringify(animations, null, 2));
fs.writeFileSync(path.join(MANIFEST_DIR, "asset-rights.json"), JSON.stringify(assetRights, null, 2));
fs.writeFileSync(path.join(MANIFEST_DIR, "component-assets.json"), JSON.stringify(componentAssets, null, 2));
console.log("Generated all research manifests.");
