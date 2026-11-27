"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EPISODES } from "@/content/episodes";
import { EpisodeCard } from "@/components/episodes/EpisodeCard";

export function EpisodeCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !trackRef.current) return;

    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 42,
      ease: "none",
      repeat: -1,
    });
    tweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, []);

  useEffect(() => {
    if (!tweenRef.current) return;
    if (paused) tweenRef.current.pause();
    else tweenRef.current.resume();
  }, [paused]);

  return (
    <div
      className="episode-carousel-viewport"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={trackRef} className="episode-carousel-track">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            style={{ display: "flex", gap: "24px", flex: "none" }}
            aria-hidden={dupIdx === 1 ? "true" : undefined}
          >
            {EPISODES.map((ep) => (
              <EpisodeCard
                key={`${dupIdx}-${ep.id}`}
                episode={ep}
                variant="carousel"
                inert={dupIdx === 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
