import type { Metadata } from "next";
import { ASSETS } from "@/lib/assets";
import { HOSTS } from "@/content/hosts";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PodcastHero } from "@/components/hero/PodcastHero";
import { BroadcastTicker } from "@/components/marquee/BroadcastTicker";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { GiantTypographyMarquee } from "@/components/marquee/GiantTypographyMarquee";
import { BackgroundPodcastVideo } from "@/components/media/BackgroundPodcastVideo";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { EpisodeCarousel } from "@/components/episodes/EpisodeCarousel";
import { FloatingPodcastGallery } from "@/components/gallery/FloatingPodcastGallery";
import { FeaturedPodcastShowcase } from "@/components/featured-podcast/FeaturedPodcastShowcase";
import { HostCard } from "@/components/hosts/HostCard";
import { PricingSection } from "@/components/pricing/PricingSection";
import { ListenerReviewCarousel } from "@/components/testimonials/ListenerReviewCarousel";
import { FAQSection } from "@/components/faq/FAQAccordion";
import { NewsletterPanel } from "@/components/newsletter/NewsletterPanel";

export const metadata: Metadata = {
  title: "Podlux - Podcast & Radio Broadcast",
};

const HOME_STATS = [
  { label: "Episodes Published", target: 150, suffix: "+" },
  { label: "Monthly Listeners", target: 50, suffix: "K+" },
  { label: "Amazing Guests", target: 80, suffix: "+" },
];

export default function HomePage() {
  const homeHosts = HOSTS.slice(0, 3);

  return (
    <SiteLayout>
      <PodcastHero />

      <BroadcastTicker />

      {/* About Introduction + Studio Image + Counters */}
      <section className="about-section" aria-label="About Podlux">
        <div className="marquee-top-edge" aria-hidden="true">
          <img src={ASSETS.marqueeTopWave} alt="" className="edge-wave-img" />
          <img src={ASSETS.marqueeTopWave} alt="" className="edge-wave-img" />
        </div>

        <div className="container">
          <div className="about-layout">
            <div className="about-info-box">
              <SectionLabel text="About Us" tone="dark" />
              <div className="label-info-text">
                Discover the Inspiring Story Behind Our Podcast and the Passion That
                Drives Every Conversation We Share With Listeners Around the World.
              </div>
            </div>

            <div className="about-info-bottom-box">
              <div className="about-info-image-wrap">
                <img
                  src={ASSETS.homeBannerStudio}
                  width={1260}
                  height={620}
                  alt="Two podcast hosts conversing across microphones in a violet-lit brick studio"
                />
              </div>

              <div className="about-count-wrap">
                {HOME_STATS.map((stat) => (
                  <div key={stat.label} className="about-count-item">
                    <div className="about-count-label-box">
                      <img src={ASSETS.labelIcon} width={16} height={16} alt="" aria-hidden="true" />
                      <span className="about-count-label">{stat.label}</span>
                    </div>
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      className="about-count-text"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="marquee-bottom-edge" aria-hidden="true">
          <img src={ASSETS.marqueeBottomWave} alt="" className="edge-wave-img" />
          <img src={ASSETS.marqueeBottomWave} alt="" className="edge-wave-img" />
        </div>
      </section>

      <GiantTypographyMarquee />

      <BackgroundPodcastVideo />

      {/* Latest Podcasts Carousel */}
      <section className="episode-section" aria-label="Latest Podcasts">
        <div className="container container--full">
          <div className="episode-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text="Recent Episodes" tone="light" />
              <DimensionalHeading
                as="h2"
                variant="section"
                text="Latest Podcasts"
                centered
              />
            </div>

            <EpisodeCarousel />
          </div>
        </div>
      </section>

      <FloatingPodcastGallery />

      <FeaturedPodcastShowcase />

      {/* Meet the Team (First 3 Hosts) */}
      <section className="host-section" aria-label="Meet the Team">
        <div className="container">
          <div className="host-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text="Our Host" tone="dark" />
              <DimensionalHeading
                as="h2"
                variant="section"
                text="Meet the Team"
                centered
              />
            </div>

            <div className="host-content-wrap">
              {homeHosts.map((host) => (
                <HostCard key={host.id} host={host} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <PricingSection labelText="Pricing" headingText="Choose & Listen" />

      <ListenerReviewCarousel />

      <FAQSection />

      <NewsletterPanel flushTop />
    </SiteLayout>
  );
}
