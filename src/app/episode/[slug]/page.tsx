import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EPISODES, getEpisodeBySlug } from "@/content/episodes";
import { ASSETS } from "@/lib/assets";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { EpisodeCard } from "@/components/episodes/EpisodeCard";

export function generateStaticParams() {
  return EPISODES.map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);
  if (!episode) return { title: "Episode Not Found" };
  return { title: episode.title };
}

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);
  if (!episode) notFound();

  const related = episode.relatedEpisodeIds
    .map((id) => EPISODES.find((e) => e.id === id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <SiteLayout>
      <section className="detail-hero-section" aria-label={`Episode ${episode.number}`}>
        <div className="container">
          <div className="detail-layout">
            <div className="detail-header">
              <div className="episode-badge">
                <span className="episode-badge__dot" aria-hidden="true" />
                <span className="episode-badge__text">Episode {episode.number}</span>
              </div>

              <div className="episode-duration-box" style={{ color: "var(--color-white)" }}>
                <img
                  src={ASSETS.epDetailClockWhite}
                  width={16}
                  height={16}
                  alt=""
                  aria-hidden="true"
                />
                <span className="episode-duration-text">{episode.durationLabel}</span>
              </div>

              <h1 className="detail-title">{episode.title}</h1>

              <div className="speaker-row" style={{ color: "var(--color-white)" }}>
                <img
                  src={ASSETS.epDetailMicWhite}
                  width={13}
                  height={18}
                  alt=""
                  aria-hidden="true"
                />
                <span>{episode.detailSpeaker}</span>
              </div>
            </div>

            <div className="detail-banner-wrap">
              <img
                src={episode.detailBannerAsset}
                width={1336}
                height={520}
                alt={episode.coverAlt}
                className="detail-banner-img"
              />
            </div>

            <div className="episode-rich">
              {episode.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="more-episodes-section" aria-label="More Episodes">
        <div className="container">
          <div className="more-episode-layout">
            <h2 className="more-heading">More Episodes</h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-6)",
                flex: 1,
                maxWidth: "890px",
              }}
            >
              {related.map((rel) => (
                <EpisodeCard key={rel.id} episode={rel} variant="listing" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
