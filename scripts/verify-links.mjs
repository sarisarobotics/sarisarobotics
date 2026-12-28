import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function resolveDistTarget(rawRef, currentFile) {
  const clean = rawRef.split('#')[0].split('?')[0].trim();
  if (!clean) return null;
  if (
    clean.startsWith('http://') ||
    clean.startsWith('https://') ||
    clean.startsWith('mailto:') ||
    clean.startsWith('tel:') ||
    clean.startsWith('sms:') ||
    clean.startsWith('data:')
  )
    return null;

  let relPath = clean;
  if (clean.startsWith('/')) {
    relPath = clean.slice(1);
  } else {
    const dirRel = path.relative(DIST, path.dirname(currentFile));
    relPath = path.posix.join(dirRel.replace(/\\/g, '/'), clean);
  }

  const candidate = path.join(DIST, relPath);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const idx = path.join(candidate, 'index.html');
  if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return idx;
  const html = candidate + '.html';
  if (fs.existsSync(html) && fs.statSync(html).isFile()) return html;
  return false;
}

const htmlFiles = walkHtml(DIST);
const brokenInternal = [];
const canonicalMismatches = [];
const missingOgImages = [];
const externalUrls = new Set();

for (const file of htmlFiles) {
  const relHtml = '/' + path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const cleanHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

  // Verify internal href/src references resolve in dist/
  const attrRegex = /\b(?:href|src)=["']([^"']+)["']/gi;
  let m;
  while ((m = attrRegex.exec(cleanHtml)) !== null) {
    const val = m[1];
    if (val.includes('${')) continue;
    if (val.startsWith('https://') || val.startsWith('http://')) {
      externalUrls.add(val);
      continue;
    }
    const baseClean = val.split('#')[0].split('?')[0];
    if (baseClean.startsWith('/') && baseClean !== '/' && !baseClean.endsWith('/') && !path.posix.basename(baseClean).includes('.')) {
      canonicalMismatches.push({ file: relHtml, internalHrefWithoutTrailingSlash: val });
    }
    const target = resolveDistTarget(val, file);
    if (target === false) {
      brokenInternal.push({ from: relHtml, ref: val });
    }
  }

  // Verify canonical URL trailing slash matches Astro directory build (except 404.html)
  const canMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
  if (canMatch && !relHtml.endsWith('/404.html')) {
    const canon = canMatch[1];
    const u = new URL(canon);
    if (u.pathname !== '/' && !u.pathname.endsWith('/')) {
      canonicalMismatches.push({ file: relHtml, canonical: canon });
    }
  }

  if (!html.includes('og-preview.png')) {
    missingOgImages.push(relHtml);
  }
}

// Verify sitemap-0.xml trailing slashes match canonicals
const sitemapPath = path.join(DIST, 'sitemap-0.xml');
const sitemapUrls = [];
if (fs.existsSync(sitemapPath)) {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  const locRegex = /<loc>([^<]+)<\/loc>/gi;
  let lm;
  while ((lm = locRegex.exec(sm)) !== null) {
    sitemapUrls.push(lm[1]);
    const u = new URL(lm[1]);
    if (u.pathname !== '/' && !u.pathname.endsWith('/')) {
      canonicalMismatches.push({ file: 'sitemap-0.xml', canonical: lm[1] });
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML files, ${sitemapUrls.length} sitemap URLs, ${externalUrls.size} unique external URLs.`);

if (brokenInternal.length > 0) {
  console.error('BROKEN INTERNAL LINKS:', brokenInternal.slice(0, 20));
  process.exit(1);
}
if (canonicalMismatches.length > 0) {
  console.error('CANONICAL / SITEMAP TRAILING-SLASH MISMATCHES:', canonicalMismatches.slice(0, 20));
  process.exit(1);
}
if (missingOgImages.length > 0) {
  console.error('PAGES MISSING OG PREVIEW IMAGE:', missingOgImages.slice(0, 20));
  process.exit(1);
}

// Optional live external HTTP link check when --live is passed
if (process.argv.includes('--live')) {
  const checkList = Array.from(externalUrls).filter(
    (u) => !u.startsWith('https://sarisarobotics.pages.dev') && !u.startsWith('https://schema.org') && !u.includes('{search_term_string}')
  );
  console.log(`Probing ${checkList.length} external URLs (HEAD/GET)...`);
  const brokenExt = [];
  const queue = [...checkList];
  const worker = async () => {
    while (queue.length > 0) {
      const url = queue.shift();
      try {
        let resp = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(7000) });
        if (resp.status === 405 || resp.status === 403 || resp.status === 400) {
          resp = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(7000) });
        }
        if (resp.status >= 400 && resp.status !== 403 && resp.status !== 429 && resp.status !== 999) {
          brokenExt.push({ url, status: resp.status });
        }
      } catch (err) {
        brokenExt.push({ url, status: err.name || 'ERR' });
      }
    }
  };
  await Promise.all(Array.from({ length: 12 }, worker));
  console.log(`External URL check finished. Hard failures (>=400 non-WAF): ${brokenExt.length}`);
  if (brokenExt.length > 0) {
    console.log('External link notes:', brokenExt);
  }
}
