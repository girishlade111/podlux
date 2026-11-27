"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ASSETS } from "@/lib/assets";
import { SITE_CONFIG } from "@/config/site";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";

function ArrowSvg() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        d="M11.875 8.4375L9.6875 10.625L7.5 8.4375"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M9.6875 10.625V6.875C9.6875 5.49429 8.56819 4.375 7.1875 4.375H2.8125"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export function PodcastHero() {
  const waveTrackRef = useRef<HTMLDivElement | null>(null);
  const micRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (waveTrackRef.current) {
        gsap.to(waveTrackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
      if (micRef.current) {
        gsap.fromTo(
          micRef.current,
          { y: 24, opacity: 0.92 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="home-hero-section" aria-label="Podlux Broadcast Hero">
      <div className="container">
        <div className="home-hero-layout">
          <div className="home-hero-top">
            <div className="home-info-box">
              <DimensionalHeading as="h1" variant="hero" text="PODCAST" />
            </div>

            <div className="wave-item-list" aria-hidden="true">
              <div ref={waveTrackRef} className="wave-item-wrap">
                {Array.from({ length: 8 }).map((_, i) => (
                  <img
                    key={i}
                    src={ASSETS.heroWaveform}
                    width={800}
                    height={182}
                    alt=""
                    className="wave-item"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="home-bottom-info-wrap">
            <div className="home-bottom-info-left">
              <div className="home-left-info">Your Everyday Podcast Broadcast</div>
              <Button href="/contact" variant="cream">
                Get in touch
              </Button>
            </div>

            <div className="home-bottom-info-right">
              <div className="home-social-list-box">
                <div className="star-title-box">
                  <img
                    src={ASSETS.heroStarIcon}
                    width={14}
                    height={14}
                    alt=""
                    aria-hidden="true"
                  />
                  <div className="social-info-title">Follow Us</div>
                </div>

                <div>
                  {SITE_CONFIG.socialLinks.map((soc, idx) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-icon-box ${idx === 0 ? "social-icon-box--top" : ""}`}
                    >
                      <span className="social-text">{soc.label}</span>
                      <span className="social-icon-wrap" aria-hidden="true">
                        <span className="social-icon-track">
                          <span className="social-icon">
                            <ArrowSvg />
                          </span>
                          <span className="social-icon social-icon--purple">
                            <ArrowSvg />
                          </span>
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="round-image" aria-hidden="true">
            <img
              src={ASSETS.heroPurpleOutline}
              width={660}
              height={660}
              alt=""
              style={{ width: "100%", height: "auto" }}
            />
          </div>

          <div ref={micRef} className="micro-box" aria-hidden="true">
            <img
              src={ASSETS.heroMicrophone}
              width={915}
              height={915}
              alt="Vintage metallic broadcast microphone"
              className="hero-mic-img"
            />
          </div>

          <div className="music-one" aria-hidden="true">
            <img src={ASSETS.musicNotePurple} width={44} height={54} alt="" />
          </div>
          <div className="music-two" aria-hidden="true">
            <img src={ASSETS.musicNoteOrange} width={78} height={56} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
