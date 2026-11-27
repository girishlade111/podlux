import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = 'https://podlux.webflow.io';
const ROOT = process.cwd();
const RESEARCH_DIR = path.join(ROOT, 'research', 'reference');

const ROUTES = [
  { id: 'home', path: '/' },
  { id: 'about', path: '/about' },
  { id: 'episodes-index', path: '/episodes' },
  { id: 'host', path: '/host' },
  { id: 'price', path: '/price' },
  { id: 'blog-index', path: '/blog' },
  { id: 'contact', path: '/contact' },
  { id: 'instructions', path: '/instructions' },
  { id: 'style-guide', path: '/style-guide' },
  { id: 'licenses', path: '/licenses' },
  { id: 'changelog', path: '/changelog' },
  { id: '401', path: '/401' },
  { id: '404', path: '/404' },
  { id: 'ep-01', path: '/episode/the-future-of-creativity-in-a-digital-world' },
  { id: 'ep-02', path: '/episode/building-ideas-into-successful-businesses' },
  { id: 'ep-03', path: '/episode/lessons-from-failure-growth-and-success' },
  { id: 'ep-04', path: '/episode/finding-purpose-through-creativity-and-passion' },
  { id: 'ep-05', path: '/episode/the-mindset-behind-meaningful-achievements' },
  { id: 'blog-01', path: '/blog/what-weve-learned-along-the-way' },
  { id: 'blog-02', path: '/blog/ideas-that-can-change-your-perspective' },
  { id: 'blog-03', path: '/blog/building-a-podcast-people-remember' },
  { id: 'blog-04', path: '/blog/behind-the-scenes-of-our-podcast' },
  { id: 'blog-05', path: '/blog/lessons-from-our-most-inspiring-guests' },
  { id: 'blog-06', path: '/blog/the-power-of-meaningful-conversations' },
];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function waitForStablePage(page) {
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map(async (img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        if (img.complete && img.naturalWidth > 0) return;
        try {
          if (img.decode) await img.decode();
        } catch {}
      })
    );
  });
  await page.waitForTimeout(800);
}

async function scrollThroughPage(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  const steps = Math.max(4, Math.ceil(height / 700));
  for (let i = 0; i <= steps; i++) {
    const y = Math.min(height, Math.round((height * i) / steps));
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}

async function main() {
  await ensureDir(path.join(RESEARCH_DIR, 'html'));
  await ensureDir(path.join(RESEARCH_DIR, 'dom'));
  await ensureDir(path.join(RESEARCH_DIR, 'styles', 'computed'));
  await ensureDir(path.join(RESEARCH_DIR, 'network'));
  await ensureDir(path.join(RESEARCH_DIR, 'screenshots', 'desktop'));
  await ensureDir(path.join(RESEARCH_DIR, 'screenshots', 'tablet'));
  await ensureDir(path.join(RESEARCH_DIR, 'screenshots', 'mobile'));
  await ensureDir(path.join(RESEARCH_DIR, 'screenshots', 'interaction-states'));
  await ensureDir(path.join(ROOT, 'research', 'manifests'));

  const browser = await chromium.launch({ headless: true });
  const networkLog = [];
  const routeReport = [];
  const discoveredLinks = new Set();
  const discoveredAssets = new Map();

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'America/Los_Angeles',
  });

  const page = await context.newPage();

  page.on('response', async (res) => {
    try {
      const req = res.request();
      const url = res.url();
      const type = req.resourceType();
      const status = res.status();
      const headers = res.headers();
      const entry = {
        url,
        status,
        resourceType: type,
        contentType: headers['content-type'] || '',
        contentLength: headers['content-length'] || null,
      };
      networkLog.push(entry);
      if (['image', 'font', 'media', 'stylesheet', 'script'].includes(type)) {
        if (!discoveredAssets.has(url)) {
          discoveredAssets.set(url, { ...entry, routes: [] });
        }
      }
    } catch {}
  });

  // Check robots.txt and sitemap.xml
  const metaChecks = {};
  for (const metaPath of ['/robots.txt', '/sitemap.xml']) {
    try {
      const r = await page.request.get(BASE_URL + metaPath);
      metaChecks[metaPath] = {
        status: r.status(),
        body: (await r.text()).slice(0, 10000),
      };
    } catch (err) {
      metaChecks[metaPath] = { error: String(err) };
    }
  }
  await fs.writeFile(
    path.join(RESEARCH_DIR, 'network', 'meta-checks.json'),
    JSON.stringify(metaChecks, null, 2)
  );

  for (const route of ROUTES) {
    const url = BASE_URL + route.path;
    console.log(`[1440px] Visiting ${route.id}: ${url}`);
    let httpStatus = null;
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      httpStatus = response ? response.status() : null;
    } catch (e) {
      console.error(`Failed goto ${url}:`, e.message);
      routeReport.push({ ...route, url, error: e.message });
      continue;
    }

    await waitForStablePage(page);
    await scrollThroughPage(page);
    await waitForStablePage(page);

    const html = await page.content();
    await fs.writeFile(path.join(RESEARCH_DIR, 'html', `${route.id}.html`), html, 'utf8');

    // Screenshot full page and above-the-fold at 1440px
    await page.screenshot({
      path: path.join(RESEARCH_DIR, 'screenshots', 'desktop', `${route.id}-fold.png`),
      fullPage: false,
    });
    await page.screenshot({
      path: path.join(RESEARCH_DIR, 'screenshots', 'desktop', `${route.id}-full.png`),
      fullPage: true,
    });

    // Extract DOM telemetry, links, media, fonts, computed styles, animations
    const telemetry = await page.evaluate(() => {
      const docEl = document.documentElement;
      const links = Array.from(document.querySelectorAll('a[href]')).map((a) => ({
        href: a.getAttribute('href'),
        resolved: a.href,
        text: (a.textContent || '').trim().replace(/\s+/g, ' '),
        className: a.className,
      }));
      const images = Array.from(document.querySelectorAll('img')).map((img) => {
        const rect = img.getBoundingClientRect();
        const cs = getComputedStyle(img);
        return {
          src: img.currentSrc || img.src,
          rawSrc: img.getAttribute('src'),
          srcset: img.getAttribute('srcset'),
          alt: img.alt,
          className: img.className,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          displayWidth: rect.width,
          displayHeight: rect.height,
          objectFit: cs.objectFit,
          objectPosition: cs.objectPosition,
          filter: cs.filter,
          borderRadius: cs.borderRadius,
          opacity: cs.opacity,
          zIndex: cs.zIndex,
          transform: cs.transform,
        };
      });
      const svgs = Array.from(document.querySelectorAll('svg')).map((svg, idx) => {
        const rect = svg.getBoundingClientRect();
        return {
          index: idx,
          className: svg.getAttribute('class') || '',
          viewBox: svg.getAttribute('viewBox') || '',
          width: rect.width,
          height: rect.height,
          outerHTML: svg.outerHTML.length <= 15000 ? svg.outerHTML : svg.outerHTML.slice(0, 500) + '<!--truncated-->',
        };
      });
      const videos = Array.from(document.querySelectorAll('video')).map((v) => {
        const rect = v.getBoundingClientRect();
        const cs = getComputedStyle(v);
        const sources = Array.from(v.querySelectorAll('source')).map((s) => ({
          src: s.src,
          type: s.type,
        }));
        return {
          src: v.currentSrc || v.src,
          poster: v.poster,
          autoplay: v.autoplay,
          muted: v.muted,
          loop: v.loop,
          playsInline: v.playsInline,
          duration: Number.isFinite(v.duration) ? v.duration : null,
          videoWidth: v.videoWidth,
          videoHeight: v.videoHeight,
          displayWidth: rect.width,
          displayHeight: rect.height,
          objectFit: cs.objectFit,
          sources,
          parentAttrs: v.parentElement ? Object.fromEntries(Array.from(v.parentElement.attributes).map((a) => [a.name, a.value])) : {},
        };
      });
      const audios = Array.from(document.querySelectorAll('audio, iframe')).map((el) => ({
        tag: el.tagName,
        src: el.getAttribute('src'),
        outerHTML: el.outerHTML.slice(0, 500),
      }));
      const fontsLoaded = Array.from(document.fonts).map((f) => ({
        family: f.family,
        weight: f.weight,
        style: f.style,
        status: f.status,
      }));
      const stylesheets = Array.from(document.styleSheets)
        .map((ss) => ss.href)
        .filter(Boolean);
      const scripts = Array.from(document.querySelectorAll('script[src]')).map((s) => s.src);
      const inlineScripts = Array.from(document.querySelectorAll('script:not([src])')).map((s) => s.textContent);

      // Sample key selectors computed styles & geometry
      const keySelectors = [
        'body',
        'header',
        '.navbar',
        '.nav-menu',
        '.nav-link',
        'h1',
        'h2',
        'h3',
        'p',
        'footer',
        '[class*="hero"]',
        '[class*="podcast"]',
        '[class*="ticker"]',
        '[class*="marquee"]',
        '[class*="episode"]',
        '[class*="host"]',
        '[class*="price"]',
        '[class*="pricing"]',
        '[class*="faq"]',
        '[class*="newsletter"]',
        '[class*="featured"]',
        '[class*="counter"]',
        '[class*="button"]',
        '[class*="btn"]',
      ];
      const sampledStyles = [];
      const seen = new Set();
      for (const sel of keySelectors) {
        for (const el of document.querySelectorAll(sel)) {
          if (seen.has(el)) continue;
          seen.add(el);
          if (sampledStyles.length > 250) break;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const before = getComputedStyle(el, '::before');
          const after = getComputedStyle(el, '::after');
          sampledStyles.push({
            tag: el.tagName.toLowerCase(),
            id: el.id || null,
            className: typeof el.className === 'string' ? el.className : '',
            textPreview: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100),
            rect: {
              x: Math.round(r.x * 10) / 10,
              y: Math.round(r.y * 10) / 10,
              width: Math.round(r.width * 10) / 10,
              height: Math.round(r.height * 10) / 10,
            },
            styles: {
              display: cs.display,
              position: cs.position,
              fontFamily: cs.fontFamily,
              fontSize: cs.fontSize,
              fontWeight: cs.fontWeight,
              lineHeight: cs.lineHeight,
              letterSpacing: cs.letterSpacing,
              textTransform: cs.textTransform,
              color: cs.color,
              backgroundColor: cs.backgroundColor,
              backgroundImage: cs.backgroundImage !== 'none' ? cs.backgroundImage : null,
              border: cs.border,
              borderRadius: cs.borderRadius,
              boxShadow: cs.boxShadow !== 'none' ? cs.boxShadow : null,
              textShadow: cs.textShadow !== 'none' ? cs.textShadow : null,
              webkitTextStroke: cs.webkitTextStroke,
              padding: cs.padding,
              margin: cs.margin,
              gap: cs.gap,
              maxWidth: cs.maxWidth,
              zIndex: cs.zIndex,
              opacity: cs.opacity,
              transform: cs.transform !== 'none' ? cs.transform : null,
            },
            beforeContent: before.content !== 'none' ? { content: before.content, color: before.color, bg: before.backgroundColor } : null,
            afterContent: after.content !== 'none' ? { content: after.content, color: after.color, bg: after.backgroundColor } : null,
          });
        }
      }

      const animations = document.getAnimations().map((a) => ({
        id: a.id,
        playState: a.playState,
        timing: a.effect && a.effect.getTiming ? a.effect.getTiming() : null,
      }));

      return {
        title: document.title,
        wfPage: docEl.getAttribute('data-wf-page'),
        wfSite: docEl.getAttribute('data-wf-site'),
        scrollWidth: docEl.scrollWidth,
        scrollHeight: document.body.scrollHeight,
        links,
        images,
        svgs,
        videos,
        audios,
        fontsLoaded,
        stylesheets,
        scripts,
        inlineScripts,
        sampledStyles,
        animations,
        hasGsap: typeof window.gsap !== 'undefined',
        hasScrollTrigger: typeof window.ScrollTrigger !== 'undefined',
        hasLenis: typeof window.Lenis !== 'undefined',
      };
    });

    for (const l of telemetry.links) {
      if (l.resolved && l.resolved.startsWith(BASE_URL)) {
        discoveredLinks.add(new URL(l.resolved).pathname);
      }
    }
    for (const img of telemetry.images) {
      if (img.src) {
        const cur = discoveredAssets.get(img.src) || { url: img.src, resourceType: 'image', routes: [] };
        if (!cur.routes.includes(route.path)) cur.routes.push(route.path);
        discoveredAssets.set(img.src, cur);
      }
    }

    await fs.writeFile(
      path.join(RESEARCH_DIR, 'dom', `${route.id}.json`),
      JSON.stringify(telemetry, null, 2)
    );

    routeReport.push({
      id: route.id,
      path: route.path,
      httpStatus,
      title: telemetry.title,
      wfPage: telemetry.wfPage,
      scrollHeight: telemetry.scrollHeight,
      imageCount: telemetry.images.length,
      videoCount: telemetry.videos.length,
      svgCount: telemetry.svgs.length,
      hasGsap: telemetry.hasGsap,
      hasLenis: telemetry.hasLenis,
    });
  }

  // Capture interactive states on Home, About, Contact
  console.log('Capturing interactive states...');
  await page.goto(BASE_URL + '/', { waitUntil: 'domcontentloaded' });
  await waitForStablePage(page);
  await scrollThroughPage(page);

  // Featured Podcast Tabs on Home
  const featuredInfo = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.featured-item'));
    return items.map((el, i) => ({ index: i, text: (el.textContent || '').trim(), className: el.className }));
  });
  for (let i = 0; i < featuredInfo.length; i++) {
    const el = page.locator('.featured-item').nth(i);
    await el.scrollIntoViewIfNeeded();
    await el.click();
    await page.waitForTimeout(900);
    await page.screenshot({
      path: path.join(RESEARCH_DIR, 'screenshots', 'interaction-states', `home-featured-tab-${i + 1}.png`),
    });
  }

  // FAQ Accordions on Home
  const faqTriggers = page.locator('[class*="faq"] [class*="question"], [class*="accordion"] [class*="head"], .faq-item, .accordion-item');
  const faqCount = await faqTriggers.count();
  if (faqCount > 0) {
    await faqTriggers.first().scrollIntoViewIfNeeded();
    await faqTriggers.first().click();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(RESEARCH_DIR, 'screenshots', 'interaction-states', 'home-faq-open-1.png'),
    });
  }

  // About Mission/Vision
  await page.goto(BASE_URL + '/about', { waitUntil: 'domcontentloaded' });
  await waitForStablePage(page);
  await scrollThroughPage(page);
  const aboutTabs = await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('.w-tab-link, [role="tab"]'));
    return tabs.map((t, i) => ({ index: i, text: (t.textContent || '').trim(), className: t.className }));
  });
  for (let i = 0; i < aboutTabs.length; i++) {
    const tab = page.locator('.w-tab-link, [role="tab"]').nth(i);
    await tab.scrollIntoViewIfNeeded();
    await tab.click();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(RESEARCH_DIR, 'screenshots', 'interaction-states', `about-tab-${i + 1}.png`),
    });
  }

  // Contact form details
  await page.goto(BASE_URL + '/contact', { waitUntil: 'domcontentloaded' });
  await waitForStablePage(page);
  const contactForm = await page.evaluate(() => {
    const form = document.querySelector('form');
    if (!form) return null;
    const fields = Array.from(form.querySelectorAll('input, select, textarea, button')).map((f) => ({
      tag: f.tagName.toLowerCase(),
      type: f.getAttribute('type'),
      name: f.getAttribute('name'),
      id: f.id,
      placeholder: f.getAttribute('placeholder'),
      required: f.hasAttribute('required'),
      options: f.tagName.toLowerCase() === 'select'
        ? Array.from(f.querySelectorAll('option')).map((o) => ({ value: o.value, text: o.textContent }))
        : undefined,
    }));
    return { action: form.action, method: form.method, fields };
  });

  // Tablet 768px & Mobile 390px key routes
  const responsiveRoutes = ['/', '/about', '/episodes', '/host', '/price', '/blog', '/contact', '/style-guide', '/401', '/404'];
  for (const vp of [
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const rPath of responsiveRoutes) {
      const rId = rPath === '/' ? 'home' : rPath.replace(/^\//, '');
      await page.goto(BASE_URL + rPath, { waitUntil: 'domcontentloaded' });
      await waitForStablePage(page);
      await scrollThroughPage(page);
      await page.screenshot({
        path: path.join(RESEARCH_DIR, 'screenshots', vp.name, `${rId}-fold.png`),
        fullPage: false,
      });
      await page.screenshot({
        path: path.join(RESEARCH_DIR, 'screenshots', vp.name, `${rId}-full.png`),
        fullPage: true,
      });
    }
  }

  await fs.writeFile(
    path.join(RESEARCH_DIR, 'network', 'network-summary.json'),
    JSON.stringify({
      discoveredLinks: Array.from(discoveredLinks).sort(),
      featuredInfo,
      aboutTabs,
      contactForm,
      routeReport,
      discoveredAssets: Array.from(discoveredAssets.values()),
    }, null, 2)
  );

  await browser.close();
  console.log('Reference extraction complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
