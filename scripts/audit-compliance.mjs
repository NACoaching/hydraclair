import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");

const FORBIDDEN_SITES = [
  "coin-creatif.com",
  "tonideecadeau.com",
  "grain-et-tasse.com",
  "teletravail-confort.com",
  "lecoindelair.com",
  "lecoindusommeil.com",
];

const errors = [];
const warnings = [];

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

function stripNextFlight(html) {
  return html.replace(/<script[^>]*>self\.__next_f\.push\([\s\S]*?<\/script>/g, "");
}

function htmlPathToRoute(filePath) {
  const rel = path.relative(OUT_DIR, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel === "404.html" || rel === "_not-found.html") return "/404";
  return "/" + rel.replace(/\/index\.html$/, "").replace(/\.html$/, "");
}

if (!fs.existsSync(OUT_DIR)) {
  console.error("FAIL: out/ directory does not exist. Run build first.");
  process.exit(1);
}

const htmlFiles = walkHtml(OUT_DIR);
const allRoutes = new Set(htmlFiles.map(htmlPathToRoute));

const seenTitles = new Map();
const seenDescs = new Map();
const seenH1s = new Map();
const inboundLinks = new Map();

for (const file of htmlFiles) {
  const route = htmlPathToRoute(file);
  if (route === "/404" || file.includes("_not-found")) continue;

  const rawHtml = fs.readFileSync(file, "utf8");
  const cleanHtml = stripNextFlight(rawHtml);
  const lowerClean = cleanHtml.toLowerCase();

  // 1. Anti-PBN check
  for (const forbidden of FORBIDDEN_SITES) {
    if (lowerClean.includes(forbidden)) {
      errors.push(`[ANTI-PBN] ${route}: mentions forbidden site ${forbidden}`);
    }
  }

  // 2. Amazon compliance checks
  if (/AggregateRating/i.test(cleanHtml)) {
    errors.push(`[AMAZON] ${route}: contains AggregateRating`);
  }
  if (/"offers"\s*:/i.test(cleanHtml)) {
    errors.push(`[AMAZON] ${route}: contains JSON-LD offers`);
  }
  if (/\d+,\d{1,2}\s*€/.test(cleanHtml)) {
    errors.push(`[AMAZON] ${route}: contains exact decimal Euro price`);
  }
  if (/\b\d(?:[.,]\d)?\s*\/\s*5\b/.test(cleanHtml)) {
    errors.push(`[AMAZON] ${route}: contains /5 rating`);
  }
  if (/\b(en stock|livraison rapide|retour sous 30 jours|amazon prime)\b/i.test(cleanHtml)) {
    errors.push(`[AMAZON] ${route}: contains forbidden stock/shipping/Prime claim`);
  }

  // Check affiliate link attributes
  const aTagRegex = /<a\b[^>]*>/gi;
  let aMatch;
  while ((aMatch = aTagRegex.exec(cleanHtml)) !== null) {
    const tag = aMatch[0];
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];

    if (/amazon\.fr|link\.amazon|amzn\.to/i.test(href)) {
      if (!/target="_blank"/i.test(tag)) {
        errors.push(`[AMAZON] ${route}: affiliate link missing target="_blank" (${href})`);
      }
      const relMatch = tag.match(/rel="([^"]+)"/i);
      const relVal = relMatch ? relMatch[1].toLowerCase() : "";
      for (const req of ["nofollow", "sponsored", "noopener", "noreferrer"]) {
        if (!relVal.includes(req)) {
          errors.push(`[AMAZON] ${route}: affiliate link missing rel="${req}" (${href})`);
        }
      }
    } else if (href.startsWith("/") && !href.startsWith("//")) {
      const cleanTarget = href.split("#")[0];
      if (/[?&](utm_|page=)/i.test(cleanTarget)) {
        errors.push(`[LINKS] ${route}: dirty internal link with query params (${href})`);
      }
      if (/rel="[^"]*nofollow/i.test(tag)) {
        errors.push(`[LINKS] ${route}: internal link has rel="nofollow" (${href})`);
      }
      const normalized = cleanTarget === "/" ? "/" : cleanTarget.replace(/\/+$/, "");
      if (!allRoutes.has(normalized) && !normalized.startsWith("/images/")) {
        errors.push(`[LINKS] ${route}: broken internal link -> ${normalized}`);
      } else if (normalized !== route) {
        if (!inboundLinks.has(normalized)) inboundLinks.set(normalized, new Set());
        inboundLinks.get(normalized).add(route);
      }
    } else if (/^http:\/\/(hydraclair\.com|localhost)/i.test(href) && !href.includes("localhost:3000")) {
      errors.push(`[LINKS] ${route}: insecure http internal link (${href})`);
    }
  }

  // 3. [CHECK] marker
  if (cleanHtml.includes("[CHECK]")) {
    errors.push(`[CHECK] ${route}: leftover [CHECK] marker found`);
  }

  // 4. Meta keywords
  if (/<meta[^>]+name="keywords"/i.test(cleanHtml)) {
    errors.push(`[ON-PAGE] ${route}: contains deprecated <meta name="keywords">`);
  }

  // 5. Indexability & Canonical
  const isVoluntaryLegalNoindex =
    route === "/mentions-legales" && /content="noindex,\s*follow"/i.test(cleanHtml);
  if (!isVoluntaryLegalNoindex && /content="[^"]*noindex/i.test(cleanHtml)) {
    errors.push(`[INDEX] ${route}: page is marked noindex`);
  }
  const canonicalMatch = cleanHtml.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
  if (!canonicalMatch) {
    errors.push(`[CANONICAL] ${route}: missing canonical link`);
  } else {
    const canUrl = canonicalMatch[1];
    if (route === "/" && !canUrl.endsWith("/")) {
      errors.push(`[CANONICAL] /: homepage canonical must end with "/" (got ${canUrl})`);
    }
  }

  // 6. Title, meta description, H1 uniqueness
  const titleMatch = cleanHtml.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`[ON-PAGE] ${route}: missing <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (seenTitles.has(t)) {
      errors.push(`[DUP-TITLE] ${route} duplicates ${seenTitles.get(t)}: "${t}"`);
    } else seenTitles.set(t, route);
  }

  const descMatch = cleanHtml.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i);
  if (!descMatch) {
    errors.push(`[ON-PAGE] ${route}: missing meta description`);
  } else {
    const d = descMatch[1].trim();
    if (seenDescs.has(d)) {
      errors.push(`[DUP-DESC] ${route} duplicates ${seenDescs.get(d)}`);
    } else seenDescs.set(d, route);
  }

  // 7. Heading hierarchy & single H1 & no nested <main>
  const mainCount = (cleanHtml.match(/<main\b/gi) || []).length;
  if (mainCount !== 1) {
    errors.push(`[HTML] ${route}: expected exactly 1 <main>, found ${mainCount}`);
  }

  const headings = [...cleanHtml.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: m[2].replace(/<[^>]+>/g, "").trim(),
  }));
  const h1s = headings.filter((h) => h.level === 1);
  if (h1s.length !== 1) {
    errors.push(`[HTML] ${route}: expected 1 <h1>, found ${h1s.length}`);
  } else {
    const h1Text = h1s[0].text;
    if (seenH1s.has(h1Text)) {
      errors.push(`[DUP-H1] ${route} duplicates ${seenH1s.get(h1Text)}: "${h1Text}"`);
    } else seenH1s.set(h1Text, route);
  }

  let prevLevel = 0;
  for (const h of headings) {
    if (prevLevel > 0 && h.level > prevLevel + 1) {
      errors.push(`[HN-JUMP] ${route}: heading jump H${prevLevel} -> H${h.level} ("${h.text}")`);
    }
    prevLevel = h.level;
  }

  // 8. Author Person on guides
  if (route.startsWith("/guides/")) {
    if (!/"@type"\s*:\s*"Person"/.test(cleanHtml)) {
      errors.push(`[EEAT] ${route}: guide JSON-LD missing author @type Person`);
    }
  }
}

// 9. Sitemap check
const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  errors.push("[SITEMAP] out/sitemap.xml is missing");
} else {
  const sm = fs.readFileSync(sitemapPath, "utf8");
  if (!/<loc>https?:\/\/[^<]+\/<\/loc>/.test(sm)) {
    errors.push("[SITEMAP] homepage URL in sitemap.xml must have trailing slash");
  }
}

// 10. Strategic pages >= 3 inbound links
const strategicPages = [
  "/calculateur-filtration",
  "/categorie/osmoseurs-sous-evier",
  "/categorie/filtres-robinet",
  "/categorie/filtres-gravite",
  "/categorie/carafes-filtrantes",
  "/categorie/filtres-douche",
  "/guides/meilleur-osmoseur-sous-evier-sans-reservoir",
  "/guides/filtre-eau-robinet-anti-pfas-pesticides",
  "/guides/filtre-eau-gravite-alternatives-berkey",
  "/guides/meilleure-carafe-filtrante-verre-sans-bpa",
  "/guides/meilleur-filtre-douche-anti-calcaire-peau-sensible",
  "/guides/meilleur-filtre-eau-locataire-sans-percage",
  "/guides/meilleur-filtre-eau-moins-de-100-euros",
  "/guides/osmose-inverse-vs-ultrafiltration",
  "/guides/waterdrop-g3p600-vs-g3p800",
];

for (const page of strategicPages) {
  const count = inboundLinks.get(page)?.size || 0;
  if (count < 3) {
    errors.push(`[MAILLAGE] Strategic page ${page} has only ${count} inbound links (minimum 3 required)`);
  }
}

// 11. seo-plan.csv uniqueness
const seoPlanPath = path.join(ROOT, "seo-plan.csv");
if (fs.existsSync(seoPlanPath)) {
  const lines = fs.readFileSync(seoPlanPath, "utf8").trim().split("\n").slice(1);
  const urls = new Set();
  const kws = new Set();
  for (const line of lines) {
    const cols = line.split(",");
    const url = cols[0]?.trim();
    const kw = cols[4]?.trim().toLowerCase();
    if (urls.has(url)) errors.push(`[SEO-PLAN] Duplicate URL: ${url}`);
    urls.add(url);
    if (kws.has(kw)) errors.push(`[SEO-PLAN] Duplicate primary keyword: ${kw}`);
    kws.add(kw);
  }
}

// 12. Images size (< 200 Ko) & og-default.jpg
if (fs.existsSync(PUBLIC_IMAGES)) {
  const imgs = fs.readdirSync(PUBLIC_IMAGES);
  if (!imgs.includes("og-default.jpg")) {
    errors.push("[IMAGES] Missing public/images/og-default.jpg");
  }
  for (const img of imgs) {
    const sizeKb = fs.statSync(path.join(PUBLIC_IMAGES, img)).size / 1024;
    if (img.endsWith(".webp") && sizeKb >= 200) {
      errors.push(`[IMAGES] ${img} is ${sizeKb.toFixed(1)} Ko (>= 200 Ko limit)`);
    }
  }
}

// 13. llms.txt size (< 15 Ko) & compliance
const llmsPath = path.join(OUT_DIR, "llms.txt");
if (!fs.existsSync(llmsPath)) {
  errors.push("[LLMS] out/llms.txt missing");
} else {
  const sizeKb = fs.statSync(llmsPath).size / 1024;
  if (sizeKb >= 15) errors.push(`[LLMS] llms.txt is ${sizeKb.toFixed(1)} Ko (>= 15 Ko)`);
  const txt = fs.readFileSync(llmsPath, "utf8");
  if (/\d+,\d{1,2}\s*€/.test(txt) || /\b\d(?:[.,]\d)?\s*\/\s*5\b/.test(txt)) {
    errors.push("[LLMS] llms.txt contains forbidden exact price or /5 rating");
  }
}

console.log(`Audited ${htmlFiles.length} HTML files in out/`);
if (warnings.length) {
  console.log("Warnings:", warnings);
}
if (errors.length > 0) {
  console.error(`\nFAIL: ${errors.length} compliance error(s) found:\n`);
  for (const e of errors) console.error(" -", e);
  process.exit(1);
} else {
  console.log("PASS: 0 compliance errors! All checks green.");
}
