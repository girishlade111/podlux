import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PricingSection } from "@/components/pricing/PricingSection";
import { FAQSection } from "@/components/faq/FAQAccordion";
import { NewsletterPanel } from "@/components/newsletter/NewsletterPanel";

export const metadata: Metadata = {
  title: "Price",
};

export default function PricePage() {
  return (
    <SiteLayout>
      <PricingSection
        labelText="Recent Episodes"
        headingText="Plans That Fit"
        headingLines={["Plans", "That Fit"]}
        headingAs="h1"
        headingVariant="page"
        topGapVariant
      />

      <FAQSection />

      <NewsletterPanel flushTop />
    </SiteLayout>
  );
}
