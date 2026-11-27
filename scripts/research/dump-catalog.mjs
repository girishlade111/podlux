import fs from 'node:fs';
import path from 'node:path';

const readHtml = (name) => fs.readFileSync(path.join('research/reference/html', `${name}.html`), 'utf8');
const clean = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const homeHtml = readHtml('home');
const aboutHtml = readHtml('about');
const blogHtml = readHtml('blog-index');
const p401Html = readHtml('401');
const p404Html = readHtml('404');
const instrHtml = readHtml('instructions');
const styleHtml = readHtml('style-guide');
const episodesHtml = readHtml('episodes-index');

const out = {};

// Home intro & stats
out.homeIntro = clean(homeHtml.match(/class="label-info-text"[^>]*>([\s\S]*?)<\/div>/)?.[1]);
out.homeStats = [...homeHtml.matchAll(/class="about-count-item"[\s\S]*?about-count-label"[^>]*>([^<]+)<[\s\S]*?about-count-text[^"]*"[^>]*>([^<]+)</g)].map(m => ({ label: clean(m[1]), value: clean(m[2]) }));

// Home marquee rows
out.marqueeRows = {};
for (const cls of ['stack-one', 'stack-two', 'stack-three', 'stack-four']) {
  const idx = homeHtml.indexOf(`class="${cls}"`);
  const slice = homeHtml.slice(idx, idx + 3000);
  const texts = [...slice.matchAll(/class="sound-text"[^>]*>([^<]+)</g)].map(m => m[1]);
  const imgs = [...slice.matchAll(/src="([^"]+)"[^>]*class="sound-icon"/g)].map(m => m[1]);
  out.marqueeRows[cls] = { texts: [...new Set(texts)], icons: [...new Set(imgs)] };
}

// About intro & stats cards & testimonials
out.aboutIntro = clean(aboutHtml.match(/class="label-info-text"[^>]*>([\s\S]*?)<\/div>/)?.[1]);
out.aboutStatsCards = aboutHtml.split('class="about-card"').slice(1).map((c) => {
  const icon = c.match(/src="([^"]+)"/)?.[1];
  const title = c.match(/class="card-title"[^>]*>([^<]+)</)?.[1];
  const count = c.match(/class="counter-text[^"]*"[^>]*>([^<]+)</)?.[1];
  const info = c.match(/class="card-info"[^>]*>([^<]+)</)?.[1];
  return { icon, title: clean(title), count: clean(count), info: clean(info) };
});

out.aboutTestimonials = aboutHtml.split('class="testimonial-image-info-wrap"').slice(1).map((s) => ({
  img: s.match(/src="([^"]+)"/)?.[1],
  text: clean(s.match(/class="testimonial-text"[^>]*>([\s\S]*?)<\/div>/)?.[1]),
  name: clean(s.match(/class="testimonial-name"[^>]*>([^<]+)</)?.[1]),
  role: clean(s.match(/class="testimonial-designation"[^>]*>([^<]+)</)?.[1]),
}));

// Blog listing cards
out.blogCards = blogHtml.split('class="blog-card"').slice(1).map((b) => ({
  img: b.match(/src="([^"]+)"/)?.[1],
  category: clean(b.match(/class="label-text-item"[^>]*>([^<]+)</)?.[1]),
  date: clean([...b.matchAll(/class="label-text-item"[^>]*>([^<]+)</g)][1]?.[1]),
  title: clean(b.match(/class="blog-title"[^>]*>([^<]+)</)?.[1]),
  href: b.match(/href="([^"]+)"/)?.[1],
}));

// Episode card icons on episodes-index
const firstEpCard = episodesHtml.split('class="episod-card"')[1] || '';
out.episodeCardIcons = [...firstEpCard.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)].map(m => m[1]);

// Home review icons (star, quote, arrows)
const reviewSection = homeHtml.slice(homeHtml.indexOf('class="section testimonial"'), homeHtml.indexOf('class="section faq'));
out.reviewIcons = [...new Set([...reviewSection.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)].map(m => m[1]))];
out.reviewArrows = [...reviewSection.matchAll(/class="(left|right)-arrow[\s\S]*?<\/a>/g)].map(m => m[0]);

// Pricing icons
const priceSection = homeHtml.slice(homeHtml.indexOf('class="section priceing"'), homeHtml.indexOf('class="section testimonial"'));
out.pricingIcons = [...new Set([...priceSection.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)].map(m => m[1]))];

// FAQ icon
const faqSection = homeHtml.slice(homeHtml.indexOf('class="section faq'), homeHtml.indexOf('class="section cta'));
out.faqIcons = [...new Set([...faqSection.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)].map(m => m[1]))];

// 401 & 404
out.p401 = {
  lockImg: p401Html.match(/class="lock-icon"[^>]*src="([^"]+)"|src="([^"]+)"[^>]*class="lock-icon"/)?.[1] || p401Html.match(/utility-page-wrap[\s\S]*?src="([^"]+)"/)?.[1],
  text: clean(p401Html.slice(p401Html.indexOf('utility-page-wrap'), p401Html.indexOf('class="section footer"'))),
};
out.p404 = {
  text: clean(p404Html.slice(p404Html.indexOf('utility-page-wrap'), p404Html.indexOf('class="section footer"'))),
};

// Instructions HTML
const instrStart = instrHtml.indexOf('class="instruction-box"');
const instrEnd = instrHtml.indexOf('class="section footer"');
out.instructionsHtml = instrHtml.slice(instrStart, instrEnd);

// Blog details full extraction
out.blogDetails = {};
for (let i = 1; i <= 6; i++) {
  const bHtml = readHtml(`blog-0${i}`);
  const main = bHtml.slice(bHtml.indexOf('class="blog-details-layout"'), bHtml.indexOf('class="section faq'));
  out.blogDetails[`blog-0${i}`] = {
    bannerImg: main.match(/class="blog-banner-image"[^>]*src="([^"]+)"|src="([^"]+)"[^>]*class="blog-banner-image"/)?.[1] || main.match(/blog-banner-image-wrap[\s\S]*?src="([^"]+)"/)?.[1],
    authorImg: main.match(/author-card[\s\S]*?src="([^"]+)"/)?.[1],
    authorName: clean(main.match(/class="author-name"[^>]*>([^<]+)</)?.[1]),
    authorRole: clean(main.match(/class="author-name"[\s\S]*?class="author-designation"[^>]*>([^<]+)<|class="author-name"[^>]*>[^<]+<\/div><div[^>]*>([^<]+)</)?.[1] || main.match(/class="author-name"[^>]*>[^<]+<\/div><div[^>]*>([^<]+)</)?.[1]),
    intro: clean(main.match(/class="blog-right-text"[^>]*>([\s\S]*?)<\/div>/)?.[1]),
    richTextHtml: main.match(/class="blog-rich-text[^"]*"[^>]*>([\s\S]*?)<\/div><\/div><\/div><\/div>/)?.[1] || main.slice(main.indexOf('blog-rich-text')),
  };
}

// Episode details full extraction
out.episodeDetails = {};
for (let i = 1; i <= 5; i++) {
  const eHtml = readHtml(`ep-0${i}`);
  const main = eHtml.slice(eHtml.indexOf('class="episode-page-layout"'), eHtml.indexOf('class="section episode-item"'));
  out.episodeDetails[`ep-0${i}`] = {
    bannerImg: main.match(/episode-banner-image-box[\s\S]*?src="([^"]+)"/)?.[1],
    speaker: clean(main.match(/class="micro-text white"[^>]*>([^<]+)</)?.[1]),
    richHtml: main.slice(main.indexOf('episode-rich')),
  };
}

fs.writeFileSync('research/reference/content/extracted-catalog.json', JSON.stringify(out, null, 2));
console.log('Wrote research/reference/content/extracted-catalog.json');
