"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_CONTENT } from "@/content/gallery";
import { SectionLabel } from "@/components/common/SectionLabel";
import { Button } from "@/components/common/Button";

gsap.registerPlugin(ScrollTrigger);

export function FloatingPodcastGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-image--one, .gallery-image--three",
        { xPercent: 12, scale: 0.9 },
        {
          xPercent: 0,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".gallery-image--two, .gallery-image--four",
        { xPercent: -12, scale: 0.9 },
        {
          xPercent: 0,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="gallery-section" aria-label="Podcast Gallery">
      <div className="container">
        <div className="gallery-layout">
          <div className="gallery-box">
            <SectionLabel text={GALLERY_CONTENT.label} tone="dark" />
            <div className="gallery-text">
              {GALLERY_CONTENT.statementPrefix}
              <span className="gallery-music-glyph" aria-hidden="true">
                &#9835;{" "}
              </span>
              {GALLERY_CONTENT.statementSuffix}
            </div>
            <Button href={GALLERY_CONTENT.ctaHref} variant="purple">
              {GALLERY_CONTENT.ctaLabel}
            </Button>
          </div>

          {GALLERY_CONTENT.images.map((img) => (
            <img
              key={img.id}
              src={img.asset}
              width={img.width}
              height={img.height}
              alt={img.alt}
              className={`gallery-image gallery-image--${img.position}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
