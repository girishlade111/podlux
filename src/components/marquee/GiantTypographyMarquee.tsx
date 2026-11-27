"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { GIANT_MARQUEE_ROWS } from "@/content/gallery";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";

export function GiantTypographyMarquee() {
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const tweens: gsap.core.Tween[] = [];
    rowRefs.current.forEach((el, idx) => {
      if (!el) return;
      const row = GIANT_MARQUEE_ROWS[idx];
      if (!row) return;
      if (row.direction === "left") {
        tweens.push(
          gsap.fromTo(
            el,
            { xPercent: 0 },
            { xPercent: -50, duration: 28 + idx * 2, ease: "none", repeat: -1 }
          )
        );
      } else {
        tweens.push(
          gsap.fromTo(
            el,
            { xPercent: -50 },
            { xPercent: 0, duration: 28 + idx * 2, ease: "none", repeat: -1 }
          )
        );
      }
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="text-marquee-section" aria-label="Show Brands Marquee">
      <div className="container container--full">
        <div className="text-marquee-layout">
          {GIANT_MARQUEE_ROWS.map((row, rowIdx) => (
            <div key={row.id} className="text-marquee-row">
              <div
                ref={(el) => {
                  rowRefs.current[rowIdx] = el;
                }}
                className="text-marquee-track"
              >
                {[0, 1, 2, 3].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    className="text-item-box"
                    aria-hidden={dupIdx > 0 ? "true" : undefined}
                  >
                    {row.items.map((phrase, itemIdx) => (
                      <div key={`${dupIdx}-${itemIdx}`} className="text-item-box">
                        <img
                          src={row.icon}
                          width={94}
                          height={94}
                          alt=""
                          aria-hidden="true"
                          className="sound-icon"
                        />
                        <DimensionalHeading
                          as="div"
                          variant="marquee"
                          text={phrase}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
