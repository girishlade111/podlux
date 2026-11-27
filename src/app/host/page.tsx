import type { Metadata } from "next";
import { HOSTS } from "@/content/hosts";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { HostCard } from "@/components/hosts/HostCard";
import { FAQSection } from "@/components/faq/FAQAccordion";
import { NewsletterPanel } from "@/components/newsletter/NewsletterPanel";

export const metadata: Metadata = {
  title: "Host",
};

export default function HostPage() {
  return (
    <SiteLayout>
      <section className="host-page-section" aria-label="Meet the Team">
        <div className="container">
          <div className="host-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text="Our Host" tone="light" />
              <DimensionalHeading
                as="h1"
                variant="page"
                text="Meet the Team"
                lines={["Meet the", "Team"]}
                centered
              />
            </div>

            <div className="host-content-wrap">
              {HOSTS.map((host) => (
                <HostCard key={host.id} host={host} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />

      <NewsletterPanel flushTop />
    </SiteLayout>
  );
}
