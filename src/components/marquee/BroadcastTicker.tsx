"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ASSETS } from "@/lib/assets";
import { TICKER_TOPICS } from "@/content/gallery";

export function BroadcastTicker() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !trackRef.current) return;

    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 24,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="brand-section" aria-label="Broadcast Topics">
      <div className="container container--full">
        <div className="brand-box-wrap">
          <div className="brand-box">
            <div ref={trackRef} className="brand-track">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="brand-item-group"
                  aria-hidden={dupIdx === 1 ? "true" : undefined}
                >
                  {TICKER_TOPICS.map((topic) => (
                    <div key={`${dupIdx}-${topic}`} className="brand-item">
                      <img
                        src={ASSETS.tickerSoundIcon}
                        width={22}
                        height={22}
                        alt=""
                        aria-hidden="true"
                      />
                      <span className="brand-text">{topic}</span>
                    </div>
                  ))}
                  {TICKER_TOPICS.map((topic) => (
                    <div key={`${dupIdx}-b-${topic}`} className="brand-item">
                      <img
                        src={ASSETS.tickerSoundIcon}
                        width={22}
                        height={22}
                        alt=""
                        aria-hidden="true"
                      />
                      <span className="brand-text">{topic}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
