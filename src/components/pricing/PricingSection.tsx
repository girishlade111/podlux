import { PRICING_PLANS } from "@/content/pricing";
import { ASSETS } from "@/lib/assets";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";

interface PricingSectionProps {
  labelText?: string;
  headingText?: string;
  headingLines?: string[];
  headingAs?: "h1" | "h2";
  headingVariant?: "section" | "page";
  topGapVariant?: boolean;
}

export function PricingSection({
  labelText = "Pricing",
  headingText = "Choose & Listen",
  headingLines,
  headingAs = "h2",
  headingVariant = "section",
  topGapVariant = false,
}: PricingSectionProps) {
  return (
    <section
      className="pricing-section"
      style={topGapVariant ? { paddingTop: "var(--top-gap)" } : undefined}
      aria-label="Pricing Plans"
    >
      <div className="container">
        <div className="pricing-layout">
          <div className="episode-label-title-wrap">
            <SectionLabel text={labelText} tone="light" />
            <DimensionalHeading
              as={headingAs}
              variant={headingVariant}
              text={headingText}
              lines={headingLines}
              centered
            />
          </div>

          <div className="price-content-wrap">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`price-card-wrap ${
                  plan.surfaceVariant === "enterprise" ? "price-card-wrap--enterprise" : ""
                }`}
              >
                <div className="price-info-box-top">
                  <div className="price-icon-info-wrap">
                    <div className="price-icon-box">
                      <img src={plan.iconAsset} width={34} height={34} alt="" aria-hidden="true" />
                    </div>
                    <div className="price-info-wrap">
                      <h3 className="price-card-title">{plan.name}</h3>
                      <p className="price-text">{plan.description}</p>
                    </div>
                  </div>

                  <div className="price-info">
                    <span className="price-amount">{plan.priceDisplay}</span>
                    <span className="price-text">{plan.billingLabel}</span>
                  </div>
                </div>

                <div className="price-info-button-wrap">
                  <div className="price-bottom-info-wrap">
                    {plan.features.map((feat) => (
                      <div key={feat.label} className="price-info-item-wrap">
                        <span className="price-icon-wrap" aria-hidden="true">
                          <img
                            src={feat.included ? ASSETS.pricingCheck : ASSETS.pricingCross}
                            width={14}
                            height={14}
                            alt=""
                          />
                        </span>
                        <span
                          className="price-feature-label"
                          style={feat.included ? undefined : { opacity: 0.6 }}
                        >
                          {feat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button href={plan.ctaHref} variant={plan.buttonVariant} fullWidth>
                    {plan.ctaLabel}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
