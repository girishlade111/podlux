import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/content/articles";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionLabel } from "@/components/common/SectionLabel";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { FAQSection } from "@/components/faq/FAQAccordion";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <SiteLayout>
      <section className="blog-section" aria-label="Latest Articles">
        <div className="container">
          <div className="blog-layout">
            <div className="episode-label-title-wrap">
              <SectionLabel text="Recent Episodes" tone="light" />
              <DimensionalHeading
                as="h1"
                variant="page"
                text="Latest Article"
                lines={["Latest", "Article"]}
                centered
              />
            </div>

            <div className="blog-collection-list">
              {ARTICLES.map((article) => (
                <article key={article.id} className="blog-card">
                  <div className="blog-card-image-wrap">
                    <img
                      src={article.coverAsset}
                      width={540}
                      height={340}
                      alt={article.coverAlt}
                      className="blog-card-image"
                    />
                  </div>

                  <div className="blog-info-wrap">
                    <div className="blog-label-box-wrap">
                      <span>( {article.category} )</span>
                      <span className="blog-dot" aria-hidden="true" />
                      <span>{article.publishedAt}</span>
                    </div>

                    <h2 className="blog-title">{article.listingTitle}</h2>

                    <Link
                      href={`/blog/${article.slug}`}
                      className="episode-cta-btn"
                    >
                      <span className="episode-cta-btn__text">{article.ctaLabel}</span>
                      <span className="episode-cta-btn__overlay" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </SiteLayout>
  );
}
