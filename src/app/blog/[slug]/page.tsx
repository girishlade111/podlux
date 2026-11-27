import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug } from "@/content/articles";
import { SITE_CONFIG } from "@/config/site";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { FAQSection } from "@/components/faq/FAQAccordion";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.documentTitle };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const heading =
    SITE_CONFIG.mode === "reference"
      ? article.detailHeading
      : article.listingTitle;

  return (
    <SiteLayout>
      <section className="detail-hero-section" aria-label={article.listingTitle}>
        <div className="container">
          <div className="detail-layout">
            <div className="detail-header">
              <SectionLabel text="Article single" tone="light" />
              <h1 className="detail-title">{heading}</h1>
            </div>

            <div className="detail-banner-wrap">
              <img
                src={article.bannerAsset}
                width={1336}
                height={511}
                alt={article.coverAlt}
                className="detail-banner-img"
              />
            </div>

            <div className="blog-info-box">
              <aside className="blog-author-left" aria-label="Story Teller">
                <div className="author-card">
                  <img
                    src={article.storyteller.portraitAsset}
                    width={302}
                    height={205}
                    alt={article.storyteller.name}
                    className="author-image"
                  />
                  <div className="author-info-wrap">
                    <span
                      style={{
                        color: "var(--color-stone)",
                        fontSize: "var(--type-body-sm)",
                      }}
                    >
                      Story Teller :
                    </span>
                    <div className="author-name">{article.storyteller.name}</div>
                    <div className="author-role">{article.storyteller.role}</div>

                    <div className="author-social-wrap">
                      <a
                        href="https://x.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="author-social-btn"
                        aria-label="Storyteller on X"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="author-social-btn"
                        aria-label="Storyteller on Instagram"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </a>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="author-social-btn"
                        aria-label="Storyteller on LinkedIn"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </aside>

              <article className="blog-details-info-wrap">
                <p className="blog-right-text">{article.introduction}</p>

                <div className="blog-rich-text">
                  {article.blocks.map((block, idx) => {
                    if (block.type === "h2") {
                      return <h2 key={idx}>{block.content}</h2>;
                    }
                    if (block.type === "blockquote") {
                      return <blockquote key={idx}>{block.content}</blockquote>;
                    }
                    if (block.type === "image") {
                      return (
                        <img
                          key={idx}
                          src={block.content}
                          width={746}
                          height={440}
                          alt={block.alt || ""}
                        />
                      );
                    }
                    return <p key={idx}>{block.content}</p>;
                  })}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </SiteLayout>
  );
}
