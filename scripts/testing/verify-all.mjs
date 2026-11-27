import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const BASE_LOCAL = "http://127.0.0.1:3456";
const ROOT = process.cwd();
const REF_SHOTS = path.join(ROOT, "research", "reference", "screenshots", "desktop");
const COMP_DIR = path.join(ROOT, "research", "comparisons");

const ROUTES = [
  { id: "home", path: "/" },
  { id: "about", path: "/about" },
  { id: "episodes-index", path: "/episodes" },
  { id: "host", path: "/host" },
  { id: "price", path: "/price" },
  { id: "blog-index", path: "/blog" },
  { id: "contact", path: "/contact" },
  { id: "instructions", path: "/instructions" },
  { id: "style-guide", path: "/style-guide" },
  { id: "licenses", path: "/licenses" },
  { id: "changelog", path: "/changelog" },
  { id: "401", path: "/401" },
  { id: "404", path: "/404" },
  { id: "ep-01", path: "/episode/the-future-of-creativity-in-a-digital-world" },
  { id: "ep-02", path: "/episode/building-ideas-into-successful-businesses" },
  { id: "ep-03", path: "/episode/lessons-from-failure-growth-and-success" },
  { id: "ep-04", path: "/episode/finding-purpose-through-creativity-and-passion" },
  { id: "ep-05", path: "/episode/the-mindset-behind-meaningful-achievements" },
  { id: "blog-01", path: "/blog/what-weve-learned-along-the-way" },
  { id: "blog-02", path: "/blog/ideas-that-can-change-your-perspective" },
  { id: "blog-03", path: "/blog/building-a-podcast-people-remember" },
  { id: "blog-04", path: "/blog/behind-the-scenes-of-our-podcast" },
  { id: "blog-05", path: "/blog/lessons-from-our-most-inspiring-guests" },
  { id: "blog-06", path: "/blog/the-power-of-meaningful-conversations" },
];

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Local server failed to start within timeout");
}

async function compareFoldScreenshot(localPngPath, refPngPath, diffOutPath) {
  try {
    const [localBuf, refBuf] = await Promise.all([
      fs.readFile(localPngPath),
      fs.readFile(refPngPath),
    ]);
    const localMeta = await sharp(localBuf).metadata();
    const w = localMeta.width || 1440;
    const h = localMeta.height || 900;
    const refResized = await sharp(refBuf).resize(w, h, { fit: "cover", position: "top" }).ensureAlpha().raw().toBuffer();
    const localRaw = await sharp(localBuf).resize(w, h).ensureAlpha().raw().toBuffer();
    const diff = new PNG({ width: w, height: h });
    const numDiff = pixelmatch(localRaw, refResized, diff.data, w, h, { threshold: 0.15 });
    await fs.writeFile(diffOutPath, PNG.sync.write(diff));
    return { width: w, height: h, diffPixels: numDiff, diffPercent: Number(((numDiff / (w * h)) * 100).toFixed(2)) };
  } catch (e) {
    return { error: e.message };
  }
}

async function main() {
  await fs.mkdir(path.join(COMP_DIR, "local-desktop"), { recursive: true });
  await fs.mkdir(path.join(COMP_DIR, "diffs"), { recursive: true });
  await fs.mkdir(path.join(ROOT, "research", "reports"), { recursive: true });

  const server = spawn("npx", ["next", "start", "-p", "3456", "-H", "127.0.0.1"], {
    cwd: ROOT,
    shell: true,
    stdio: "pipe",
  });

  try {
    await waitForServer(BASE_LOCAL);
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();

    const consoleErrors = [];
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    const routeResults = [];
    const axeSummary = [];

    for (const r of ROUTES) {
      const res = await page.goto(BASE_LOCAL + r.path, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);

      const checks = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src"));
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const nativeSelects = document.querySelectorAll("select").length;
        return {
          title: document.title,
          imgCount: imgs.length,
          brokenImgs,
          overflow,
          nativeSelects,
          scrollHeight: document.body.scrollHeight,
        };
      });

      const localFold = path.join(COMP_DIR, "local-desktop", `${r.id}-fold.png`);
      await page.screenshot({ path: localFold, fullPage: false });

      let visualDiff = null;
      if (["home", "about", "episodes-index", "host", "price", "blog-index", "contact", "style-guide", "401", "404"].includes(r.id)) {
        const refFold = path.join(REF_SHOTS, `${r.id}-fold.png`);
        const diffOut = path.join(COMP_DIR, "diffs", `${r.id}-fold-diff.png`);
        visualDiff = await compareFoldScreenshot(localFold, refFold, diffOut);
      }

      if (["home", "about", "contact", "episodes-index", "style-guide", "401", "404"].includes(r.id)) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
        axeSummary.push({
          route: r.path,
          violations: axe.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
        });
      }

      routeResults.push({
        id: r.id,
        path: r.path,
        status: res?.status() || null,
        ...checks,
        visualDiff,
      });
    }

    // Verify unknown route returns 404
    const unknownRes = await page.goto(BASE_LOCAL + "/non-existent-podlux-page", { waitUntil: "domcontentloaded" });
    const unknownStatus = unknownRes?.status();

    // Interactive checks:
    // 1. Featured Podcast tabs
    await page.goto(BASE_LOCAL + "/", { waitUntil: "domcontentloaded" });
    await page.locator(".featured-item").nth(1).scrollIntoViewIfNeeded();
    await page.locator(".featured-item").nth(1).click();
    await page.waitForTimeout(850);
    const featuredActiveTab = await page.locator(".featured-item").nth(1).getAttribute("aria-selected");

    // 2. FAQ toggle
    const faqBtn = page.locator(".faq-trigger").first();
    await faqBtn.scrollIntoViewIfNeeded();
    await faqBtn.click();
    const faqExpanded = await faqBtn.getAttribute("aria-expanded");

    // 3. Newsletter API form
    await page.locator(".cta-input-box").fill("listener@example.com");
    await page.locator(".cta-form-wrap button[type='submit']").click();
    await page.waitForTimeout(400);
    const newsletterStatusText = await page.locator(".cta-form-wrap .form-feedback").textContent();

    // 4. Contact form custom ARIA select + API submit
    await page.goto(BASE_LOCAL + "/contact", { waitUntil: "domcontentloaded" });
    await page.locator("#contact-name").fill("Alex Tester");
    await page.locator("#contact-email").fill("alex@example.com");
    await page.locator("#contact-phone").fill("555-0100");
    await page.locator(".custom-select__trigger").click();
    await page.locator(".custom-select__option").first().click();
    await page.locator("#contact-message").fill("Testing podcast production inquiry.");
    await page.locator(".contact-form button[type='submit']").click();
    await page.waitForTimeout(400);
    const contactStatusText = await page.locator(".contact-form .form-feedback").textContent();

    // 5. About Mission/Vision tabs
    await page.goto(BASE_LOCAL + "/about", { waitUntil: "domcontentloaded" });
    await page.locator(".journey-tab-btn").nth(1).scrollIntoViewIfNeeded();
    await page.locator(".journey-tab-btn").nth(1).click();
    const aboutVisionTitle = await page.locator(".journey-card-box .journey-title").textContent();

    // 6. Mobile 390px menu & overflow check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE_LOCAL + "/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(300);
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    await page.locator(".burger-menu").click();
    const mobileMenuExpanded = await page.locator(".burger-menu").getAttribute("aria-expanded");

    const report = {
      routeResults,
      unknownStatus,
      interactions: {
        featuredActiveTab,
        faqExpanded,
        newsletterStatusText: newsletterStatusText?.trim(),
        contactStatusText: contactStatusText?.trim(),
        aboutVisionTitle,
        mobileOverflow,
        mobileMenuExpanded,
      },
      axeSummary,
      consoleErrors,
    };

    await fs.writeFile(path.join(ROOT, "research", "reports", "verification-report.json"), JSON.stringify(report, null, 2));
    console.log("VERIFICATION COMPLETE:", JSON.stringify({
      routesChecked: routeResults.length,
      brokenImagesTotal: routeResults.reduce((s, r) => s + r.brokenImgs.length, 0),
      overflowRoutes: routeResults.filter((r) => r.overflow).map((r) => r.path),
      nativeSelectsTotal: routeResults.reduce((s, r) => s + r.nativeSelects, 0),
      unknownStatus,
      interactions: report.interactions,
      axeViolations: axeSummary.map((a) => ({ route: a.route, count: a.violations.length, details: a.violations })),
      consoleErrorsCount: consoleErrors.length,
    }, null, 2));

    await browser.close();
  } finally {
    if (process.platform === "win32" && server.pid) {
      spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      server.kill();
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
