"use client";

import { useState } from "react";
import { FAQS } from "@/content/faqs";
import { ASSETS } from "@/lib/assets";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-label-title-wrap">
            <SectionLabel text="FAQ" tone="dark" />
            <div className="faq-title-limit">
              <DimensionalHeading
                as="h2"
                variant="section"
                text="FAQ & Answers"
                lines={["FAQ &", "Answers"]}
              />
            </div>
          </div>

          <div className="faq-info-list-wrap">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    id={`${item.id}-trigger`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span className="faq-title">{item.question}</span>
                    <img
                      src={ASSETS.faqArrow}
                      width={20}
                      height={20}
                      alt=""
                      aria-hidden="true"
                      className="faq-arrow-icon"
                    />
                  </button>
                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={`${item.id}-trigger`}
                    className="faq-answer-wrap"
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
