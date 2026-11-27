import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = process.cwd();
const REF_DIR = path.join(ROOT, 'research', 'reference');
const ORIG_DIR = path.join(ROOT, 'assets-source', 'original');
const PUBLIC_ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const CSS_URL = 'https://cdn.prod.website-files.com/6acdb92c4ca443dbda08af53/css/podlux.webflow.shared.506018e09.css';

async function ensureDir(d) {
  await fs.mkdir(d, { recursive: true });
}

function safeName(url) {
  const u = new URL(url);
  const base = decodeURIComponent(path.basename(u.pathname)).replace(/[^a-zA-Z0-9._-]/g, '_');
  const hash = crypto.createHash('md5').update(url).digest('hex').slice(0, 8);
  return `${hash}_${base}`;
}

async function main() {
  await ensureDir(path.join(REF_DIR, 'styles'));
  await ensureDir(ORIG_DIR);
  await ensureDir(PUBLIC_ASSETS_DIR);
  await ensureDir(path.join(ROOT, 'research', 'manifests'));

  // 1. Download shared CSS
  console.log('Downloading shared Webflow CSS...');
  const cssRes = await fetch(CSS_URL);
  const cssText = await cssRes.text();
  await fs.writeFile(path.join(REF_DIR, 'styles', 'podlux.webflow.shared.css'), cssText, 'utf8');

  // 2. Collect all asset URLs from DOM JSONs, HTML, and CSS
  const urlSet = new Map(); // url -> { routes: Set, types: Set }
  const addUrl = (url, route, type) => {
    if (!url || url.startsWith('data:') || url.startsWith('blob:') || !url.startsWith('http')) return;
    if (!urlSet.has(url)) urlSet.set(url, { routes: new Set(), types: new Set() });
    if (route) urlSet.get(url).routes.add(route);
    if (type) urlSet.get(url).types.add(type);
  };

  // From CSS url(...)
  const cssUrlRegex = /url\((['"]?)(https?:\/\/[^)'"]+)\1\)/g;
  let m;
  while ((m = cssUrlRegex.exec(cssText)) !== null) {
    addUrl(m[2], 'stylesheet', 'css-url');
  }

  // From DOM JSONs and HTMLs
  const domFiles = await fs.readdir(path.join(REF_DIR, 'dom'));
  for (const f of domFiles) {
    if (!f.endsWith('.json')) continue;
    const routeId = f.replace(/\.json$/, '');
    const data = JSON.parse(await fs.readFile(path.join(REF_DIR, 'dom', f), 'utf8'));
    for (const img of data.images || []) {
      addUrl(img.src, routeId, 'image');
      addUrl(img.rawSrc, routeId, 'image');
      if (img.srcset) {
        for (const part of img.srcset.split(',')) {
          const u = part.trim().split(/\s+/)[0];
          if (u && u.startsWith('http')) addUrl(u, routeId, 'image-srcset');
        }
      }
    }
    for (const v of data.videos || []) {
      addUrl(v.src, routeId, 'video');
      if (v.parentAttrs?.['data-poster-url']) addUrl(v.parentAttrs['data-poster-url'], routeId, 'poster');
      for (const s of v.sources || []) addUrl(s.src, routeId, 'video');
    }
  }

  // Also scan HTML files for cdn.prod.website-files.com URLs
  const htmlFiles = await fs.readdir(path.join(REF_DIR, 'html'));
  const cdnRegex = /https:\/\/cdn\.prod\.website-files\.com\/[^\s"'<>)]+/g;
  for (const f of htmlFiles) {
    if (!f.endsWith('.html')) continue;
    const routeId = f.replace(/\.html$/, '');
    const html = await fs.readFile(path.join(REF_DIR, 'html', f), 'utf8');
    let hm;
    while ((hm = cdnRegex.exec(html)) !== null) {
      const u = hm[0].replace(/&amp;/g, '&');
      if (/\.(png|jpg|jpeg|webp|svg|gif|mp4|webm|woff2?|ttf|otf)(\?|$)/i.test(u)) {
        addUrl(u, routeId, 'html-cdn');
      }
    }
  }

  console.log(`Discovered ${urlSet.size} unique asset URLs.`);

  // Filter out srcset responsive thumbnails if we want both or prioritize original
  const manifest = [];
  const shaMap = new Map(); // sha256 -> assetId

  let idx = 0;
  for (const [url, info] of urlSet.entries()) {
    idx++;
    const filename = safeName(url);
    const localOrig = path.join(ORIG_DIR, filename);
    let status = 'pending';
    let mimeType = '';
    let fileSize = 0;
    let sha256 = '';
    let width = null;
    let height = null;
    let hasAlpha = null;
    let duplicateOf = null;
    let deliveryPath = '';

    try {
      const res = await fetch(url);
      if (!res.ok) {
        status = `http-${res.status}`;
      } else {
        mimeType = res.headers.get('content-type') || '';
        const buf = Buffer.from(await res.arrayBuffer());
        fileSize = buf.length;
        sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        await fs.writeFile(localOrig, buf);
        status = 'acquired';

        if (shaMap.has(sha256)) {
          duplicateOf = shaMap.get(sha256);
        } else {
          shaMap.set(sha256, `asset-${String(idx).padStart(3, '0')}`);
        }

        // Check dimensions via sharp for raster images
        if (/\.(png|jpg|jpeg|webp|gif)$/i.test(filename) || mimeType.startsWith('image/')) {
          if (mimeType.includes('svg') || filename.endsWith('.svg')) {
            // Check SVG dimensions from viewBox
            const svgStr = buf.toString('utf8');
            const vb = svgStr.match(/viewBox=["']([^"']+)["']/);
            if (vb) {
              const parts = vb[1].trim().split(/[\s,]+/).map(Number);
              if (parts.length === 4) {
                width = parts[2];
                height = parts[3];
              }
            }
          } else {
            try {
              const meta = await sharp(buf).metadata();
              width = meta.width || null;
              height = meta.height || null;
              hasAlpha = meta.hasAlpha ?? null;
            } catch {}
          }
        }

        // Copy non-srcset-resized or unique files into public/assets/cdn/ for direct fidelity
        if (!duplicateOf) {
          const publicDir = path.join(PUBLIC_ASSETS_DIR, 'cdn');
          await ensureDir(publicDir);
          const publicFile = path.join(publicDir, filename);
          await fs.writeFile(publicFile, buf);
          deliveryPath = `/assets/cdn/${filename}`;
        }
      }
    } catch (err) {
      status = `error: ${err.message}`;
    }

    manifest.push({
      id: `asset-${String(idx).padStart(3, '0')}`,
      sourceUrl: url,
      originalFilename: decodeURIComponent(path.basename(new URL(url).pathname)),
      localFilename: filename,
      referenceRoutes: Array.from(info.routes),
      discoveryTypes: Array.from(info.types),
      mimeType,
      originalFileSize: fileSize,
      originalWidth: width,
      originalHeight: height,
      hasTransparency: hasAlpha,
      sha256,
      duplicateOf,
      masterPath: `assets-source/original/${filename}`,
      deliveryPath,
      acquisitionStatus: status,
    });
  }

  await fs.writeFile(
    path.join(ROOT, 'research', 'manifests', 'assets.json'),
    JSON.stringify(manifest, null, 2)
  );
  console.log(`Saved ${manifest.length} asset records (${shaMap.size} unique binaries).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
