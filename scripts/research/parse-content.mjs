import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

// Actually let's parse the saved HTML files using node regex/DOM or Playwright offline!
// Wait: using a local Playwright page.setContent or linkedom/jsdom isn't needed if we load html in Playwright or parse cleanly.
// Even better: Playwright is already installed, or we can parse via simple cheerio-like/Playwright. Let's use Playwright on local file:// or setContent with JS disabled!
const ROOT = process.cwd();
const HTML_DIR = path.join(ROOT, 'research', 'reference', 'html');
const OUT_DIR = path.join(ROOT, 'research', 'reference', 'content');

const PAGES = [
  'home', 'about', 'episodes-index', 'host', 'price', 'blog-index', 'contact',
  'instructions', 'style-guide', 'licenses', 'changelog', '401', '404',
  'ep-01', 'ep-02', 'ep-03', 'ep-04', 'ep-05',
  'blog-01', 'blog-02', 'blog-03', 'blog-04', 'blog-05', 'blog-06',
];

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  const allParsed = {};

  for (const id of PAGES) {
    const html = await fs.readFile(path.join(HTML_DIR, `${id}.html`), 'utf8');
    await page.setContent(html, { waitUntil: 'domcontentloaded' });

    const data = await page.evaluate(() => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      const sections = Array.from(document.body.children)
        .filter((el) => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE')
        .map((sec, idx) => ({
          index: idx,
          tag: sec.tagName.toLowerCase(),
          className: sec.className,
          id: sec.id || null,
          text: clean(sec.textContent),
          imgs: Array.from(sec.querySelectorAll('img')).map((i) => ({
            src: i.getAttribute('src'),
            alt: i.getAttribute('alt'),
            className: i.className,
          })),
          links: Array.from(sec.querySelectorAll('a')).map((a) => ({
            href: a.getAttribute('href'),
            text: clean(a.textContent),
            className: a.className,
          })),
          svgs: Array.from(sec.querySelectorAll('svg')).map((s) => ({
            className: s.getAttribute('class'),
            viewBox: s.getAttribute('viewBox'),
            html: s.outerHTML,
          })),
        }));

      // Specific extractors
      const episodes = Array.from(document.querySelectorAll('.episod-card')).map((card) => ({
        badge: clean(card.querySelector('.episod-icon-info-wrap')?.textContent),
        duration: clean(card.querySelector('.episode-info-box')?.textContent),
        title: clean(card.querySelector('.episode-card-title')?.textContent),
        ctaHref: card.querySelector('.episode-button-wrap')?.getAttribute('href'),
        ctaText: clean(card.querySelector('.episode-button-wrap')?.textContent),
        speaker: clean(card.querySelector('.micor-box')?.textContent),
        coverSrc: card.querySelector('.episod-image')?.getAttribute('src'),
        listenIcons: Array.from(card.querySelectorAll('.micro-icon-wrap img')).map((i) => i.getAttribute('src')),
        otherIcons: Array.from(card.querySelectorAll('.episod-card-wrap img')).map((i) => ({
          src: i.getAttribute('src'),
          className: i.className,
        })),
      }));

      const hosts = Array.from(document.querySelectorAll('.host-item-wrap')).map((card) => ({
        label: clean(card.querySelector('.host-left')?.textContent),
        number: clean(card.querySelector('.host-top-info > .host-text, .host-top-info > div:last-child')?.textContent),
        name: clean(card.querySelector('.host-name')?.textContent),
        role: clean(card.querySelector('.host-designation')?.textContent),
        portraitSrc: card.querySelector('.host-image')?.getAttribute('src'),
        socials: Array.from(card.querySelectorAll('.host-social-box')).map((a) => ({
          href: a.getAttribute('href'),
          svg: a.innerHTML,
        })),
      }));

      const pricing = Array.from(document.querySelectorAll('.price-card-wrap')).map((card) => ({
        name: clean(card.querySelector('.price-card-title-wrap')?.textContent),
        description: clean(card.querySelector('.price-text')?.textContent),
        price: clean(card.querySelector('.price')?.textContent),
        period: clean(card.querySelector('.price-info .price-text')?.textContent),
        iconSrc: card.querySelector('.price-icon-box img')?.getAttribute('src'),
        features: Array.from(card.querySelectorAll('.price-info-item-wrap')).map((row) => ({
          label: clean(row.textContent),
          iconSrc: row.querySelector('img')?.getAttribute('src'),
        })),
        ctaText: clean(card.querySelector('.primary-button-wrap')?.textContent),
        ctaHref: card.querySelector('.primary-button-wrap')?.getAttribute('href'),
      }));

      const faqs = Array.from(document.querySelectorAll('.faq-item')).map((item) => ({
        question: clean(item.querySelector('.faq-title')?.textContent),
        answer: clean(item.querySelector('.faq-answer')?.textContent),
        iconSrc: item.querySelector('.faq-arrow-icon img, .faq-title-icon-wrap img')?.getAttribute('src'),
      }));

      const blogs = Array.from(document.querySelectorAll('.blog-card')).map((card) => ({
        coverSrc: card.querySelector('.blog-card-image')?.getAttribute('src'),
        category: clean(card.querySelector('.blog-label-box-wrap .label-text-item:first-child')?.textContent),
        date: clean(card.querySelector('.blog-label-box-wrap .label-text-item:last-child')?.textContent),
        title: clean(card.querySelector('.blog-title')?.textContent),
        ctaText: clean(card.querySelector('.episode-button-wrap')?.textContent),
        ctaHref: card.querySelector('.episode-button-wrap')?.getAttribute('href'),
      }));

      const testimonials = Array.from(document.querySelectorAll('.slider-item')).map((slide) => ({
        portraitSrc: slide.querySelector('img.testimonial-image, .testimonial-image-wrap img, .testimonial-image-info-wrap img')?.getAttribute('src'),
        text: clean(slide.querySelector('.testimonial-text')?.textContent),
        name: clean(slide.querySelector('.testimonial-name')?.textContent),
        role: clean(slide.querySelector('.testimonial-designation')?.textContent),
        starCount: slide.querySelectorAll('.star-icon-list img').length,
      }));

      const featured = Array.from(document.querySelectorAll('.featured-item')).map((tab, idx) => ({
        index: idx,
        label: clean(tab.textContent),
        title: clean(document.querySelectorAll('.feature-text')[idx]?.textContent),
        description: clean(document.querySelectorAll('.feature-text-item')[idx]?.textContent),
        mainImageSrc: document.querySelectorAll('.featured-card-image-wrap img')[idx]?.getAttribute('src'),
        supportImageSrc: document.querySelectorAll('.feature-box-image-wrap img')[idx]?.getAttribute('src'),
      }));

      return {
        title: document.title,
        sections: sections.map((s) => ({ index: s.index, className: s.className, textLen: s.text.length, textPreview: s.text.slice(0, 200) })),
        episodes,
        hosts,
        pricing,
        faqs,
        blogs,
        testimonials,
        featured,
        richHtml: {
          episodeDetail: document.querySelector('.episode-page-layout')?.innerHTML || null,
          blogDetail: document.querySelector('.blog-details-layout')?.innerHTML || null,
          instructions: document.querySelector('.instruction-box')?.innerHTML || null,
          licenses: document.querySelector('.license-layout')?.innerHTML || null,
          changelog: document.querySelector('.license-layout.change-log')?.innerHTML || null,
          styleGuide: document.querySelector('.style-gudie-layout')?.innerHTML || null,
          aboutHero: document.querySelector('.section.about-hero')?.innerHTML || null,
          aboutInfo: document.querySelector('.section.about .about-info-wrap, .about-info-wrap')?.innerHTML || null,
          aboutFeather: document.querySelector('.section.about-feather')?.innerHTML || null,
          aboutJourney: document.querySelector('.section.journey')?.innerHTML || null,
          contact: document.querySelector('.section.contact-page')?.innerHTML || null,
          homeHero: document.querySelector('.section.home-hero')?.innerHTML || null,
          homeAbout: document.querySelector('.section.about')?.innerHTML || null,
          homeMarquee: document.querySelector('.section.text-marquee')?.innerHTML || null,
          homeGallery: document.querySelector('.section.gallery')?.innerHTML || null,
          homeNewsletter: document.querySelector('.section.cta')?.innerHTML || null,
          footer: document.querySelector('.section.footer')?.innerHTML || null,
        },
      };
    });

    allParsed[id] = data;
    await fs.writeFile(path.join(OUT_DIR, `${id}.json`), JSON.stringify(data, null, 2));
  }

  await browser.close();
  console.log('Parsed all 24 HTML files into research/reference/content/');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
