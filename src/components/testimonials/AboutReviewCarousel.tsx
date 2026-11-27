"use client";

import { useState } from "react";
import { ABOUT_REVIEWS } from "@/content/about-reviews";
import { ASSETS } from "@/lib/assets";
import { SectionLabel } from "@/components/common/SectionLabel";

export function AboutReviewCarousel({ heading }: { heading: string }) {
  const [slide, setSlide] = useState(0);
  const totalSlides = Math.ceil(ABOUT_REVIEWS.length / 2);

  const prev = () => setSlide((s) => (s - 1 + totalSlides) % totalSlides);
  const next = () => setSlide((s) => (s + 1) % totalSlides);

  const pair = ABOUT_REVIEWS.slice(slide * 2, slide * 2 + 2);

  return (
    <section className="testimonial-about-section" aria-label="Listener Testimonials">
      <div className="container">
        <div className="testimonial-layout">
          <div className="episode-label-title-wrap">
            <SectionLabel text="Testimonial" tone="light" />
            <h2 className="detail-title" style={{ maxWidth: "700px" }}>
              {heading}
            </h2>
          </div>

          <div className="testimonial-content-wrap">
            <div className="testimonial-slider testimonial-slider--about" style={{ width: "100%" }}>
              <div className="about-review-grid" aria-live="polite">
                {pair.map((item) => (
                  <article key={item.id} className="about-review-card">
                    <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                      <div
                        className="star-icon-list"
                        role="img"
                        aria-label={`${item.stars} out of 5 stars`}
                      >
                        {Array.from({ length: item.stars }).map((_, s) => (
                          <img
                            key={s}
                            src={ASSETS.reviewStar}
                            width={18}
                            height={18}
                            alt=""
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="testimonial-text">{item.quote}</p>
                    </div>

                    <div className="testimonial-box">
                      <div className="about-review-author">
                        <img
                          src={item.portraitAsset}
                          width={49}
                          height={49}
                          alt={`${item.name} portrait`}
                          className="about-review-avatar"
                        />
                        <div>
                          <div className="testimonial-name">{item.name}</div>
                          <div className="testimonial-designation">{item.roleOrLocation}</div>
                        </div>
                      </div>
                      <img
                        src={ASSETS.reviewQuote}
                        width={42}
                        height={32}
                        alt=""
                        aria-hidden="true"
                      />
                    </div>
                  </article>
                ))}
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  onClick={prev}
                  className="carousel-arrow-btn"
                  aria-label="Previous testimonials"
                >
                  <img src={ASSETS.arrowLeft} width={16} height={16} alt="" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="carousel-arrow-btn"
                  aria-label="Next testimonials"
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
