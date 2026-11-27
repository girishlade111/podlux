import Link from "next/link";
import type { EpisodeRecord } from "@/content/episodes";
import { ASSETS } from "@/lib/assets";

interface EpisodeCardProps {
  episode: EpisodeRecord;
  variant?: "listing" | "carousel";
  inert?: boolean;
}

export function EpisodeCard({ episode, variant = "listing", inert = false }: EpisodeCardProps) {
  return (
    <article
      className={`episode-card ${variant === "carousel" ? "episode-card--carousel" : ""}`}
    >
      <div className="episode-card-panel">
        <div className="episode-card-info-wrap">
          <div className="episode-top-box">
            <div className="episode-top-icon-box">
              <div className="episode-badge">
                <span className="episode-badge__dot" aria-hidden="true" />
                <span className="episode-badge__text">Episode {episode.number}</span>
              </div>
              <div className="sound-box" aria-hidden="true">
                <span className="sound-icon-circle">
                  <img src={ASSETS.epSoundWhite} width={22} height={22} alt="" />
                </span>
                <img src={ASSETS.epChevrons} width={16} height={16} alt="" />
              </div>
            </div>

            <div className="episode-info-wrap">
              <div className="episode-duration-box">
                <img src={ASSETS.epClock} width={16} height={16} alt="" aria-hidden="true" />
                <span className="episode-duration-text">{episode.durationLabel}</span>
              </div>

              <h3 className="episode-card-title">{episode.title}</h3>

              <Link
                href={`/episode/${episode.slug}`}
                className="episode-cta-btn"
                tabIndex={inert ? -1 : undefined}
              >
                <span className="episode-cta-btn__text">Play Episode</span>
                <span className="episode-cta-btn__overlay" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="episode-bottom-meta">
            <div className="speaker-row">
              <img src={ASSETS.epMicSmall} width={14} height={16} alt="" aria-hidden="true" />
              <span>{episode.listingSpeaker}</span>
            </div>

            <div className="listen-on-row">
              <span className="listen-on-text">Listen on:</span>
              <div className="listen-marks-wrap" aria-hidden="true">
                {ASSETS.listenMarks.map((mark, idx) => (
                  <img key={idx} src={mark} width={16} height={16} alt="" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <img
          src={ASSETS.epWatermarkMic}
          width={140}
          height={160}
          alt=""
          aria-hidden="true"
          className="episode-watermark-mic"
        />
      </div>

      <div className="episode-image-wrap">
        <img
          src={episode.coverAsset}
          width={450}
          height={510}
          alt={episode.coverAlt}
          className="episode-image"
        />
      </div>
    </article>
  );
}
