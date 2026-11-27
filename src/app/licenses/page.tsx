import type { Metadata } from "next";
import { LICENSES_CARDS, LICENSES_INTRO } from "@/content/licenses";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export const metadata: Metadata = {
  title: "License",
};

function renderParagraphWithLinks(
  text: string,
  links?: Array<{ label: string; href: string }>
) {
  if (!links || links.length === 0) return text;

  let parts: Array<string | { label: string; href: string }> = [text];
  for (const link of links) {
    const next: Array<string | { label: string; href: string }> = [];
    for (const part of parts) {
      if (typeof part !== "string") {
        next.push(part);
        continue;
      }
      const idx = part.indexOf(link.label);
      if (idx === -1) {
        next.push(part);
      } else {
        if (idx > 0) next.push(part.slice(0, idx));
        next.push(link);
        if (idx + link.label.length < part.length) {
          next.push(part.slice(idx + link.label.length));
        }
      }
    }
    parts = next;
  }

  return parts.map((p, i) =>
    typeof p === "string" ? (
      <span key={i}>{p}</span>
    ) : (
      <a
        key={i}
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: "underline", color: "var(--color-ink)" }}
      >
        {p.label}
      </a>
    )
  );
}

export default function LicensesPage() {
  return (
    <SiteLayout>
      <section className="utility-hero-section" aria-label="License Hero">
        <div className="container">
          <div className="page-title-button-wrap" style={{ padding: "0 var(--space-5)" }}>
            <SectionLabel text="Legal" tone="light" />
            <DimensionalHeading
              as="h1"
              variant="page"
              text="License"
              centered
            />
            <p className="utility-hero-desc">
              All graphical assets in this template are licensed for personal and
              commercial use. If you&rsquo;d like to use a specific asset, please
              check the license below.
            </p>
          </div>
        </div>
      </section>

      <section className="utility-body-section" aria-label="Asset Licenses">
        <div className="container">
          <div className="style-guide-layout">
            <p
              style={{
                maxWidth: "870px",
                color: "var(--color-black)",
                fontSize: "var(--type-h5)",
                lineHeight: "var(--lh-130)",
                fontWeight: 600,
              }}
            >
              {LICENSES_INTRO}
            </p>

            <div className="license-grid">
              {LICENSES_CARDS.map((card) => (
                <article key={card.number} className="license-card">
                  <div className="license-number">{card.number}</div>
                  <h2 className="license-title">{card.title}</h2>
                  <div className="license-details">
                    {card.paragraphs.map((p, i) => (
                      <p key={i}>{renderParagraphWithLinks(p.text, p.links)}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
