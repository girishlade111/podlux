import type { Metadata } from "next";
import { ASSETS } from "@/lib/assets";
import {
  STYLE_GUIDE_COLORS,
  STYLE_GUIDE_TYPE_SCALE,
} from "@/content/style-guide";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Style Guide",
};

export default function StyleGuidePage() {
  return (
    <SiteLayout>
      <section className="utility-hero-section" aria-label="Style Guide Hero">
        <div className="container">
          <div className="page-title-button-wrap" style={{ padding: "0 var(--space-5)" }}>
            <SectionLabel text="Design System" tone="light" />
            <DimensionalHeading
              as="h1"
              variant="page"
              text="Style Guide"
              centered
            />
            <p className="utility-hero-desc">
              The colors, typography and components that give Podlux its bold,
              broadcast-ready look.
            </p>
          </div>
        </div>
      </section>

      <section className="utility-body-section" aria-label="Design System Specimens">
        <div className="container">
          <div className="style-guide-layout">
            {/* 01 Colors */}
            <div className="style-guide-group">
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
                <SectionLabel text="01 - Colors" tone="dark" />
                <h2 className="style-guide-heading">Color Palette</h2>
                <p style={{ color: "var(--color-stone)" }}>
                  A warm cream canvas, deep ink surfaces and an electric purple accent.
                </p>
              </div>

              <div className="style-guide-grid">
                {STYLE_GUIDE_COLORS.map((swatch) => (
                  <div key={swatch.name} className="style-swatch-card">
                    <div className={`style-swatch-block ${swatch.swatchClass}`} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <div
                        style={{
                          fontSize: "var(--type-h6)",
                          fontWeight: 600,
                          color: "var(--color-ink)",
                        }}
                      >
                        {swatch.name}
                      </div>
                      <div
                        style={{
                          fontSize: "var(--type-body-sm)",
                          color: "var(--color-stone)",
                        }}
                      >
                        {swatch.hex} &middot; {swatch.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 Typography */}
            <div className="style-guide-group">
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
                <SectionLabel text="02 - Typography" tone="dark" />
                <h2 className="style-guide-heading">Type Scale</h2>
                <p style={{ color: "var(--color-stone)" }}>
                  BBH Hegarty for loud display moments, Manrope for everything you read,
                  Geist for small labels.
                </p>
              </div>

              <div className="style-type-panel">
                {STYLE_GUIDE_TYPE_SCALE.map((row) => (
                  <div key={row.role} className="style-type-row">
                    <div className="style-type-left">
                      <div
                        style={{
                          fontSize: "var(--type-h6)",
                          fontWeight: 600,
                          color: "var(--color-ink)",
                        }}
                      >
                        {row.role}
                      </div>
                      <div
                        style={{
                          fontSize: "var(--type-body-sm)",
                          color: "var(--color-stone)",
                        }}
                      >
                        {row.meta}
                      </div>
                    </div>

                    <div style={{ flex: 1 }}>
                      {row.specimenType === "display" && (
                        <DimensionalHeading
                          as="div"
                          variant="section"
                          text={row.specimenText}
                        />
                      )}
                      {row.specimenType === "h1" && (
                        <div
                          style={{
                            fontSize: "var(--type-h3)",
                            fontWeight: 600,
                            color: "var(--color-black)",
                            lineHeight: "var(--lh-130)",
                          }}
                        >
                          {row.specimenText}
                        </div>
                      )}
                      {row.specimenType === "h2" && (
                        <div
                          style={{
                            fontSize: "var(--type-stat)",
                            fontWeight: 600,
                            color: "var(--color-ink)",
                            lineHeight: "var(--lh-110)",
                          }}
                        >
                          {row.specimenText}
                        </div>
                      )}
                      {row.specimenType === "bodyLarge" && (
                        <div
                          style={{
                            fontSize: "var(--type-body-lg)",
                            lineHeight: "var(--lh-150)",
                            color: "var(--color-stone)",
                            maxWidth: "280px",
                          }}
                        >
                          {row.specimenText}
                        </div>
                      )}
                      {row.specimenType === "body" && (
                        <div
                          style={{
                            fontSize: "var(--type-body)",
                            color: "var(--color-stone)",
                          }}
                        >
                          {row.specimenText}
                        </div>
                      )}
                      {row.specimenType === "label" && (
                        <SectionLabel text={row.specimenText} tone="dark" />
                      )}
                      {row.specimenType === "logo" && (
                        <img
                          src={ASSETS.logoStyleGuideBlack}
                          width={125}
                          height={28}
                          alt="Podlux black wordmark"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 03 Components */}
            <div className="style-guide-group">
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
                <SectionLabel text="03 - Components" tone="dark" />
                <h2 className="style-guide-heading">Buttons &amp; Tags</h2>
                <p style={{ color: "var(--color-stone)" }}>
                  Pill-shaped buttons and labels used across every page. Buttons are
                  components — edit the Label property.
                </p>
              </div>

              <div className="style-buttons-panel">
                <Button href="/contact" variant="dark">
                  Book a Call
                </Button>
                <Button href="/contact" variant="cream">
                  Book a Call
                </Button>
                <Button href="/contact" variant="purple">
                  Book a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
