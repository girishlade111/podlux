import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/content/about";
import { ASSETS } from "@/lib/assets";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";
import { BroadcastTicker } from "@/components/marquee/BroadcastTicker";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { MissionVisionPanel } from "@/components/about/MissionVisionPanel";
import { AboutReviewCarousel } from "@/components/testimonials/AboutReviewCarousel";
import { FAQSection } from "@/components/faq/FAQAccordion";
import { NewsletterPanel } from "@/components/newsletter/NewsletterPanel";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <section className="about-hero-section" aria-label="About Podlux Hero">
        <div className="about-info-banner-wrap">
          <div className="about-info-wrap">
            <div className="page-title-button-wrap">
              <DimensionalHeading
                as="h1"
                variant="page"
                text={ABOUT_CONTENT.heroTitle}
                centered
              />
              <Button href={ABOUT_CONTENT.heroCtaHref} variant="cream">
                {ABOUT_CONTENT.heroCtaLabel}
              </Button>
            </div>

            <div className="about-title-info-wrap">
              <div className="about-info-text-wrap">
                <div className="about-info-text">
                  {ABOUT_CONTENT.heroSplitStatement}
                </div>
              </div>
              <div className="about-paragraph-wrap">
                <p className="about-paragraph">{ABOUT_CONTENT.heroSplitQuote}</p>
              </div>
            </div>
          </div>

          <div className="about-banner-image-wrap">
            <img
              src={ABOUT_CONTENT.heroBannerAsset}
              width={1440}
              height={730}
              alt={ABOUT_CONTENT.heroBannerAlt}
              className="about-banner-image"
            />
          </div>
        </div>
      </section>

      <BroadcastTicker />

      <section className="about-section" aria-label="About Introduction and Metrics">
        <div className="marquee-top-edge" aria-hidden="true">
          <img src={ASSETS.marqueeTopWave} alt="" className="edge-wave-img" />
          <img src={ASSETS.marqueeTopWave} alt="" className="edge-wave-img" />
        </div>

        <div className="container">
          <div className="about-layout">
            <div className="about-info-box">
              <SectionLabel text={ABOUT_CONTENT.introLabel} tone="dark" />
              <div className="label-info-text">{ABOUT_CONTENT.introStatement}</div>
            </div>

            <div className="about-stats-grid">
              {ABOUT_CONTENT.statsCards.map((card) => (
                <article key={card.id} className="about-stat-card">
                  <div className="about-stat-card__top">
                    <img
                      src={card.iconAsset}
                      width={46}
                      height={44}
                      alt=""
                      aria-hidden="true"
                    />
                    <h2 className="about-stat-card__title">{card.label}</h2>
                  </div>

                  <div className="about-stat-card__bottom">
                    <AnimatedCounter
                      target={card.target}
                      suffix={card.suffix}
                      className="about-stat-card__count"
                    />
                    <p className="about-stat-card__info">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="marquee-bottom-edge" aria-hidden="true">
          <img src={ASSETS.marqueeBottomWave} alt="" className="edge-wave-img" />
          <img src={ASSETS.marqueeBottomWave} alt="" className="edge-wave-img" />
        </div>
      </section>

      <section className="about-features-section" aria-label="Why We Podcast">
        <div className="container">
          <div className="about-features-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text={ABOUT_CONTENT.whyLabel} tone="light" />
              <DimensionalHeading
                as="h2"
                variant="section"
                text={ABOUT_CONTENT.whyHeading}
                centered
              />
            </div>

            <div className="about-features-grid">
              {ABOUT_CONTENT.whyCards.map((item) => (
                <article key={item.id} className="about-feature-card">
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
                    <div className="about-feature-icon-wrap">
                      <img
                        src={item.iconAsset}
                        width={28}
                        height={28}
                        alt=""
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="about-feature-title">{item.title}</h3>
                  </div>

                  <p className="about-feature-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MissionVisionPanel />

      <AboutReviewCarousel heading={ABOUT_CONTENT.testimonialSectionHeading} />

      <FAQSection />

      <NewsletterPanel flushTop />
    </SiteLayout>
  );
}
