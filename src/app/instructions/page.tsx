import type { Metadata } from "next";
import instructionsData from "@/content/instructions-data.json";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export const metadata: Metadata = {
  title: "Instructions",
};

export default function InstructionsPage() {
  return (
    <SiteLayout>
      <section className="utility-hero-section" aria-label="Instructions Hero">
        <div className="container">
          <div className="page-title-button-wrap" style={{ padding: "0 var(--space-5)" }}>
            <SectionLabel text="User Guide" tone="light" />
            <DimensionalHeading
              as="h1"
              variant="page-instructions"
              text="Instructions"
              centered
            />
          </div>
        </div>
      </section>

      <section className="utility-body-section" aria-label="Animation Documentation">
        <div className="container">
          <div className="instructions-box">
            {instructionsData.sections.map((sec) => (
              <div
                key={sec.title}
                style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}
              >
                <h2 className="instruction-section-title">{sec.title}</h2>
                <div
                  className="instruction-rich"
                  dangerouslySetInnerHTML={{ __html: sec.richHtml }}
                />
                {sec.codeText && (
                  <pre className="code-block-pre">
                    <code>{sec.codeText}</code>
                  </pre>
                )}
              </div>
            ))}

            {instructionsData.removalHtml && (
              <div
                className="instruction-rich"
                dangerouslySetInnerHTML={{ __html: instructionsData.removalHtml }}
              />
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
