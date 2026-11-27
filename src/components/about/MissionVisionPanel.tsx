"use client";

import { useState } from "react";
import { ABOUT_CONTENT } from "@/content/about";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

function TabArrow() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 31 31"
      fill="none"
      style={{ transform: "rotate(45deg)" }}
      aria-hidden="true"
    >
      <path
        d="M7.8623 22.8673L22.8673 7.8623"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M10.6763 7.8623H22.8678V20.0539"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function MissionVisionPanel() {
  const [activeTab, setActiveTab] = useState(0);
  const current = ABOUT_CONTENT.journeyTabs[activeTab];

  return (
    <section className="journey-section" aria-label="Our Mission and Vision">
      <div className="container">
        <div className="journey-layout">
          <div className="episode-label-title-wrap">
            <SectionLabel text={ABOUT_CONTENT.journeyLabel} tone="dark" />
            <DimensionalHeading
              as="h2"
              variant="section"
              text={ABOUT_CONTENT.journeyHeading}
              centered
            />
          </div>

          <div className="journey-card-box">
            <div className="journey-left-box" role="tablist" aria-label="Mission and Vision">
              {ABOUT_CONTENT.journeyTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  className={`journey-tab-btn ${activeTab === idx ? "is-active" : ""}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="journey-tab-inner">
                    <span>{tab.label}</span>
                    <TabArrow />
                  </span>
                </button>
              ))}
            </div>

            <div className="journey-right-box" role="tabpanel">
              <div className="journey-info-box">
                <h3 className="journey-title">{current.title}</h3>
                <div className="journey-paragraph">
                  {current.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="journey-image-box">
                {ABOUT_CONTENT.journeyTabs.map((tab, idx) => (
                  <img
                    key={tab.id}
                    src={tab.imageAsset}
                    alt={tab.imageAlt}
                    className="journey-image"
                    style={{ opacity: activeTab === idx ? 1 : 0 }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="journey-mobile-stack">
            {ABOUT_CONTENT.journeyTabs.map((tab) => (
              <div key={tab.id} className="journey-right-box">
                <div className="journey-info-box">
                  <h3 className="journey-title">{tab.title}</h3>
                  <div className="journey-paragraph">
                    {tab.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
                <div className="journey-image-box">
                  <img src={tab.imageAsset} alt={tab.imageAlt} className="journey-image" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
