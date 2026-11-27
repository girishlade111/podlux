"use client";

import { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";

export function BackgroundPodcastVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    video.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <section className="podcust-video-section" aria-label="Podcast Studio Background Video">
      <video
        ref={videoRef}
        className="podcust-video"
        autoPlay
        muted
        loop
        playsInline
        poster={ASSETS.videoPoster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={ASSETS.videoMp4} type="video/mp4" />
        <source src={ASSETS.videoWebm} type="video/webm" />
      </video>

      <button
        type="button"
        className="video-toggle-btn"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
        aria-pressed={!isPlaying}
      >
        <img
          src={isPlaying ? ASSETS.videoPauseIcon : ASSETS.videoPlayIcon}
          width={20}
          height={20}
          alt=""
          aria-hidden="true"
        />
      </button>
    </section>
  );
}
