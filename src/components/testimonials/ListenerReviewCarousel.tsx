"use client";

import { useState } from "react";
import { HOME_REVIEWS } from "@/content/home-reviews";
import { ASSETS } from "@/lib/assets";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export function ListenerReviewCarousel() {
  const [index, setIndex] = useState(0);
  const current = HOME_REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + HOME_REVIEWS.length) % HOME_REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % HOME_REVIEWS.length);

  return (
    <section className="testimonial-section" aria-label="Listener Reviews">
      <div className="container">
        <div className="testimonial-layout">
          <div className="episode-label-title-wrap">
            <SectionLabel text="Testimonial" tone="dark" />
            <DimensionalHeading
              as="h2"
              variant="section"
              text="Listener Reviews"
              centered
            />
          </div>

          <div className="testimonial-content-wrap">
            <div className="testimonial-slider">
              <div className="testimonial-card" aria-live="polite">
                <div className="testimonial-image-wrap">
                  <img
                    src={current.portraitAsset}
                    width={506}
                    height={390}
                    alt={`${current.name} portrait`}
                    className="testimonial-image"
                  />
                </div>

                <div className="testimonial-info-wrap">
                  <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                    <div
                      className="star-icon-list"
                      role="img"
                      aria-label={`${current.stars} out of 5 stars`}
                    >
                      {Array.from({ length: current.stars }).map((_, s) => (
                        <img
                          key={s}
                          src={ASSETS.reviewStar}
                          width={20}
                          height={20}
                          alt=""
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="testimonial-text">{current.quote}</p>
                  </div>

                  <div className="testimonial-box">
                    <div>
                      <div className="testimonial-name">{current.name}</div>
                      <div className="testimonial-designation">{current.location}</div>
                    </div>
                    <img
                      src={ASSETS.reviewQuote}
                      width={52}
                      height={40}
                      alt=""
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  onClick={prev}
                  className="carousel-arrow-btn"
                  aria-label="Previous review"
                >
                  <img src={ASSETS.arrowLeft} width={16} height={16} alt="" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="carousel-arrow-btn"
                  aria-label="Next review"
                >
                  <img src={ASSETS.arrowRight} width={16} height={16} alt="" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
