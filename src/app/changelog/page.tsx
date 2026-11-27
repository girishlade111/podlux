import type { Metadata } from "next";
import { CHANGELOG_ENTRIES } from "@/content/changelog";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export const metadata: Metadata = {
  title: "Changelog",
};

export default function ChangelogPage() {
  return (
    <SiteLayout>
      <section className="utility-hero-section" aria-label="Changelog Hero">
        <div className="container">
          <div className="page-title-button-wrap" style={{ padding: "0 var(--space-5)" }}>
            <SectionLabel text="Updates" tone="light" />
            <DimensionalHeading
              as="h1"
              variant="page"
              text="Changelog"
              centered
            />
            <p className="utility-hero-desc">
              Every improvement, fix and new feature added to Podlux &mdash; newest
              first.
            </p>
          </div>
        </div>
      </section>

      <section className="utility-body-section" aria-label="Release History">
        <div className="container">
          <div className="changelog-layout">
            {CHANGELOG_ENTRIES.map((entry) => (
              <div key={entry.version} className="changelog-row">
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", minWidth: "120px" }}>
                  <div className="changelog-badge">{entry.version}</div>
                  <div style={{ color: "var(--color-stone)", fontSize: "var(--type-body-sm)" }}>
                    {entry.date}
                  </div>
                </div>

                <div className="changelog-right">
                  <h2
                    style={{
                      color: "var(--color-ink)",
                      fontSize: "var(--type-h4)",
                      lineHeight: "var(--lh-130)",
                      fontWeight: 600,
                    }}
                  >
                    {entry.title}
                  </h2>
                  <p className="about-paragraph">{entry.description}</p>

                  <div className="changelog-card-box">
                    {entry.items.map((bullet) => (
                      <div key={bullet} className="changelog-bullet-row">
                        <span className="changelog-dot" aria-hidden="true" />
                        <span style={{ color: "var(--color-ink)" }}>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
