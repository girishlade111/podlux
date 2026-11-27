"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FEATURED_PODCASTS } from "@/content/featured-podcasts";
import { ASSETS } from "@/lib/assets";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export function FeaturedPodcastShowcase() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".featured-card-image-wrap").forEach((node, i) => {
        gsap.set(node, { autoAlpha: i === 0 ? 1 : 0 });
      });

      [".feature-text", ".feature-box-image-wrap", ".feature-text-item"].forEach((sel) => {
        gsap.utils.toArray<HTMLElement>(sel).forEach((node, i) => {
          gsap.set(node, {
            yPercent: i === 0 ? 0 : 100,
            autoAlpha: i === 0 ? 1 : 0,
          });
        });
      });

      gsap.utils.toArray<HTMLElement>(".number-text").forEach((node, i) => {
        gsap.set(node, {
          autoAlpha: i === 0 ? 1 : 0,
          color: i === 0 ? "#FFFFFF" : "#999999",
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  function selectTab(nextIndex: number) {
    if (nextIndex === activeIndexRef.current || isAnimatingRef.current) return;
    const el = containerRef.current;
    if (!el) return;

    const prevIndex = activeIndexRef.current;
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scope = gsap.utils.selector(el);

    if (prefersReduced) {
      scope(".featured-card-image-wrap").forEach((node, i) => {
        gsap.set(node, { autoAlpha: i === nextIndex ? 1 : 0 });
      });
      [".feature-text", ".feature-box-image-wrap", ".feature-text-item"].forEach((sel) => {
        scope(sel).forEach((node, i) => {
          gsap.set(node, {
            yPercent: i === nextIndex ? 0 : 100,
            autoAlpha: i === nextIndex ? 1 : 0,
          });
        });
      });
      scope(".number-text").forEach((node, i) => {
        gsap.set(node, {
          autoAlpha: i === nextIndex ? 1 : 0,
          color: i === nextIndex ? "#FFFFFF" : "#999999",
        });
      });
      return;
    }

    isAnimatingRef.current = true;

    const tl = gsap.timeline({
      defaults: { duration: 0.7, ease: "power3.out" },
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    const mainImgs = scope(".featured-card-image-wrap");
    if (mainImgs[prevIndex] && mainImgs[nextIndex]) {
      tl.to(mainImgs[prevIndex], { autoAlpha: 0, duration: 0.35 }, 0);
      tl.to(mainImgs[nextIndex], { autoAlpha: 1, duration: 0.35 }, 0.35);
    }

    scope(".number-text").forEach((node, i) => {
      tl.to(
        node,
        {
          autoAlpha: i === nextIndex ? 1 : 0,
          color: i === nextIndex ? "#FFFFFF" : "#999999",
          duration: 0.3,
          ease: "power2.out",
        },
        0
      );
    });

    [".feature-text", ".feature-box-image-wrap", ".feature-text-item"].forEach((sel) => {
      const els = scope(sel);
      const prevEl = els[prevIndex];
      const nextEl = els[nextIndex];
      if (!prevEl || !nextEl) return;

      tl.to(prevEl, { yPercent: -100, autoAlpha: 0 }, 0);
      tl.fromTo(
        nextEl,
        { yPercent: 100, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1 },
        0
      );
    });
  }

  return (
    <section
      ref={containerRef}
      className="featured-section"
      style={{ backgroundImage: `url("${ASSETS.featuredBgGrid}")` }}
      aria-label="Featured Podcast"
    >
      <div className="container">
        <div className="featured-layout">
          <DimensionalHeading
            as="h2"
            variant="section"
            text="Featured Podcast"
            centered
          />

          <div className="feature-card-box">
            <div className="featured-image-box">
              {FEATURED_PODCASTS.map((item) => (
                <div key={item.id} className="featured-card-image-wrap">
                  <img
                    src={item.mainImageAsset}
                    alt={item.mainImageAlt}
                    className="featured-card-image"
                  />
                </div>
              ))}
            </div>

            <div className="featured-info-wrap">
              <div className="featured-number-text-wrap">
                <div className="number-text-box">
                  <div className="number-box">
                    {FEATURED_PODCASTS.map((item) => (
                      <div key={item.id} className="number-text">
                        {item.indexLabel}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="feature-text-wrap">
                  {FEATURED_PODCASTS.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`feature-text ${idx > 0 ? "feature-text--overlay" : ""}`}
                    >
                      {item.topic}
                    </div>
                  ))}
                </div>
              </div>

              <div className="featured-info-box">
                <div className="feature-image-box-wrap">
                  {FEATURED_PODCASTS.map((item) => (
                    <div key={item.id} className="feature-box-image-wrap">
                      <img src={item.supportImageAsset} alt={item.supportImageAlt} />
                    </div>
                  ))}
                </div>

                <div className="feature-text-box">
                  {FEATURED_PODCASTS.map((item, idx) => (
                    <p
                      key={item.id}
                      className={`feature-text-item ${idx > 0 ? "feature-text-item--overlay" : ""}`}
                    >
                      {item.description}
                    </p>
                  ))}
                </div>
              </div>

              <div className="featured-number-list" role="tablist" aria-label="Featured podcast topics">
                {FEATURED_PODCASTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === idx}
                    aria-label={`Topic ${item.indexLabel}: ${item.topic}`}
                    className={`featured-item ${activeIndex === idx ? "active" : ""}`}
                    onClick={() => selectTab(idx)}
                  >
                    {item.indexLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
