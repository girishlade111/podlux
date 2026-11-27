import type { Metadata } from "next";
import { ASSETS } from "@/lib/assets";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="contact-section" aria-label="Contact Us">
        <div className="container">
          <div className="contact-layout">
            <div className="page-title-button-wrap">
              <DimensionalHeading
                as="h1"
                variant="page"
                text="Contact Us"
                centered
              />
              <h2 className="contact-subtitle">
                I Will Be In Touch Within The Next 24 Hours!
              </h2>
            </div>

            <div className="contact-banner">
              <img
                src={ASSETS.contactBanner}
                width={1310}
                height={520}
                alt="Studio headphones and audio mobile screen on a dark desk"
              />
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
