import type { Metadata } from "next";
import { EPISODES } from "@/content/episodes";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { EpisodeCard } from "@/components/episodes/EpisodeCard";
import { FAQSection } from "@/components/faq/FAQAccordion";

export const metadata: Metadata = {
  title: "Episodes",
};

export default function EpisodesPage() {
  return (
    <SiteLayout>
      <section className="episode-page-section" aria-label="Latest Podcast Episodes">
        <div className="container">
          <div className="episode-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text="Recent Episodes" tone="light" />
              <DimensionalHeading
                as="h1"
                variant="page"
                text="Latest Podcast"
                centered
              />
            </div>

            <div className="episode-list-vertical">
              {EPISODES.map((episode) => (
                <EpisodeCard
                  key={episode.id}
                  episode={episode}
                  variant="listing"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </SiteLayout>
  );
}
