import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PLAY_STORE_PACKAGE = 'com.cssprep.velacore';
const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PLAY_STORE_PACKAGE}`;
const CACHE_TTL_MS = 15 * 60 * 1000;

interface HistogramEntry {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
  formatted: string;
  percentage: number;
}

interface PlayStoreReview {
  id: string;
  author: string;
  avatarUrl: string | null;
  rating: number;
  text: string;
  dateLabel: string;
  appVersion: string | null;
}

interface PlayStoreStatsResponse {
  appName: string;
  packageId: string;
  playStoreUrl: string;
  version: string;
  installs: string;
  updatedAt: string;
  ratingValue: number;
  ratingDisplay: string;
  totalRatings: number;
  totalRatingsFormatted: string;
  totalReviews: number;
  fiveStarCount: number;
  hasPlayAggregate: boolean;
  histogram: HistogramEntry[];
  reviews: PlayStoreReview[];
  fetchedAt: string;
}

let cachedStats: { data: PlayStoreStatsResponse; expiresAt: number } | null = null;

function formatReviewDate(epochSeconds: number | undefined): string {
  if (!epochSeconds || Number.isNaN(epochSeconds)) return 'Verified Review';
  try {
    return new Date(epochSeconds * 1000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Verified Review';
  }
}

function extractAfCallbackData(html: string, key: string): unknown | null {
  const marker = `AF_initDataCallback({key: '${key}'`;
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) return null;

  const dataMarker = 'data:';
  const dataIdx = html.indexOf(dataMarker, startIdx);
  if (dataIdx === -1) return null;

  const sideChannelIdx = html.indexOf(', sideChannel', dataIdx);
  if (sideChannelIdx === -1) return null;

  const rawJson = html.slice(dataIdx + dataMarker.length, sideChannelIdx).trim();
  try {
    return JSON.parse(rawJson);
  } catch {
    return null;
  }
}

function buildHistogramFromCounts(counts: Record<5 | 4 | 3 | 2 | 1, number>): HistogramEntry[] {
  const total = counts[5] + counts[4] + counts[3] + counts[2] + counts[1];
  const starsOrder: Array<5 | 4 | 3 | 2 | 1> = [5, 4, 3, 2, 1];
  return starsOrder.map((stars) => {
    const count = counts[stars] ?? 0;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
    return {
      stars,
      count,
      formatted: count.toLocaleString('en-US'),
      percentage,
    };
  });
}

async function fetchPlayStoreStats(): Promise<PlayStoreStatsResponse> {
  const response = await fetch(`${PLAY_STORE_URL}&hl=en&gl=PK`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });

  if (!response.ok) {
    throw new Error(`Google Play returned HTTP ${response.status}`);
  }

  const html = await response.text();
  const ds5 = extractAfCallbackData(html, 'ds:5') as unknown[] | null;
  const ds10 = extractAfCallbackData(html, 'ds:10') as unknown[] | null;

  const block = Array.isArray(ds5) && Array.isArray(ds5[1]) ? (ds5[1] as unknown[])[2] : null;
  const appBlock = Array.isArray(block) ? (block as unknown[]) : [];

  const appName =
    Array.isArray(appBlock[0]) && typeof appBlock[0][0] === 'string'
      ? appBlock[0][0]
      : 'CSS Prep: CSS Preparation';

  const installs =
    Array.isArray(appBlock[13]) && typeof appBlock[13][0] === 'string'
      ? appBlock[13][0]
      : '10+';

  const updatedAt =
    Array.isArray(appBlock[146]) &&
    Array.isArray(appBlock[146][0]) &&
    typeof appBlock[146][0][0] === 'string'
      ? appBlock[146][0][0]
      : Array.isArray(appBlock[11]) && typeof appBlock[11][0] === 'string'
        ? appBlock[11][0]
        : '2026';

  let version = '1.2.0';
  if (
    Array.isArray(appBlock[141]) &&
    Array.isArray(appBlock[141][0]) &&
    Array.isArray(appBlock[141][0][0]) &&
    typeof appBlock[141][0][0][0] === 'string'
  ) {
    version = appBlock[141][0][0][0];
  }

  // Extract individual verified Play Store reviews from ds:10
  const reviews: PlayStoreReview[] = [];
  const rawReviews = Array.isArray(ds10) && Array.isArray(ds10[0]) ? (ds10[0] as unknown[]) : [];

  for (const item of rawReviews) {
    if (!Array.isArray(item)) continue;
    const id = typeof item[0] === 'string' ? item[0] : `review-${reviews.length}`;
    const authorArr = Array.isArray(item[1]) ? item[1] : [];
    const author = typeof authorArr[0] === 'string' ? authorArr[0] : 'CSS Aspirant';

    let avatarUrl: string | null = null;
    if (
      Array.isArray(authorArr[1]) &&
      Array.isArray(authorArr[1][3]) &&
      typeof authorArr[1][3][2] === 'string'
    ) {
      avatarUrl = authorArr[1][3][2];
    }

    const rating = typeof item[2] === 'number' ? item[2] : 5;
    const text = typeof item[4] === 'string' ? item[4] : '';
    const timestampSec =
      Array.isArray(item[5]) && typeof item[5][0] === 'number' ? item[5][0] : undefined;
    const appVersion = typeof item[10] === 'string' ? item[10] : null;

    if (text.trim().length > 0) {
      reviews.push({
        id,
        author,
        avatarUrl,
        rating,
        text,
        dateLabel: formatReviewDate(timestampSec),
        appVersion,
      });
    }
  }

  // Extract official Play Store aggregateRating & 5-star histogram from block[51] if published
  const ratingBlock = Array.isArray(appBlock[51]) ? (appBlock[51] as unknown[]) : null;
  let hasPlayAggregate = false;
  let ratingValue = 0;
  let ratingDisplay = '5.0';
  let totalRatings = 0;
  let totalRatingsFormatted = '0';
  let totalReviews = reviews.length;
  const counts: Record<5 | 4 | 3 | 2 | 1, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  if (ratingBlock && Array.isArray(ratingBlock[0])) {
    hasPlayAggregate = true;
    ratingDisplay =
      typeof ratingBlock[0][0] === 'string' ? ratingBlock[0][0] : String(ratingBlock[0][1] ?? '5.0');
    ratingValue =
      typeof ratingBlock[0][1] === 'number'
        ? ratingBlock[0][1]
        : parseFloat(ratingDisplay) || 5.0;

    if (Array.isArray(ratingBlock[2])) {
      totalRatingsFormatted =
        typeof ratingBlock[2][0] === 'string'
          ? ratingBlock[2][0]
          : String(ratingBlock[2][1] ?? 0);
      totalRatings = typeof ratingBlock[2][1] === 'number' ? ratingBlock[2][1] : 0;
    }

    if (Array.isArray(ratingBlock[3]) && typeof ratingBlock[3][1] === 'number') {
      totalReviews = ratingBlock[3][1];
    }

    if (Array.isArray(ratingBlock[1])) {
      // ratingBlock[1] is [null, [str, 1star], [str, 2star], [str, 3star], [str, 4star], [str, 5star]]
      const histArr = ratingBlock[1] as Array<unknown[] | null>;
      for (const star of [1, 2, 3, 4, 5] as const) {
        const entry = histArr[star];
        if (Array.isArray(entry) && typeof entry[1] === 'number') {
          counts[star] = entry[1];
        }
      }
    }
  } else if (reviews.length > 0) {
    // Fallback strictly to verified Play Store reviews returned on Google Play page
    let sum = 0;
    for (const rev of reviews) {
      sum += rev.rating;
      const star = Math.min(5, Math.max(1, Math.round(rev.rating))) as 5 | 4 | 3 | 2 | 1;
      counts[star] += 1;
    }
    ratingValue = sum / reviews.length;
    ratingDisplay = ratingValue.toFixed(1);
    totalRatings = reviews.length;
    totalRatingsFormatted = String(reviews.length);
    totalReviews = reviews.length;
  }

  return {
    appName,
    packageId: PLAY_STORE_PACKAGE,
    playStoreUrl: PLAY_STORE_URL,
    version,
    installs,
    updatedAt,
    ratingValue,
    ratingDisplay,
    totalRatings,
    totalRatingsFormatted,
    totalReviews,
    fiveStarCount: counts[5],
    hasPlayAggregate,
    histogram: buildHistogramFromCounts(counts),
    reviews,
    fetchedAt: new Date().toISOString(),
  };
}

async function startServer() {
  const app = express();

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        `Sitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const today = new Date().toISOString().split('T')[0];
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`
    );
  });

  app.get('/api/playstore-stats', async (req, res) => {
    const forceRefresh = req.query.refresh === '1';
    if (!forceRefresh && cachedStats && Date.now() < cachedStats.expiresAt) {
      res.json(cachedStats.data);
      return;
    }

    try {
      const stats = await fetchPlayStoreStats();
      cachedStats = { data: stats, expiresAt: Date.now() + CACHE_TTL_MS };
      res.json(stats);
    } catch (error) {
      if (cachedStats) {
        res.json(cachedStats.data);
        return;
      }
      res.status(502).json({
        error: 'Unable to reach Google Play Store right now.',
        details: error instanceof Error ? error.message : 'Unknown error',
        playStoreUrl: PLAY_STORE_URL,
      });
    }
  });

  const findLocalApk = (): { filePath: string; filename: string; sizeBytes: number } | null => {
    const candidateDirs = [
      path.resolve(__dirname, 'public/downloads'),
      path.resolve(__dirname, 'dist/downloads'),
      path.resolve(__dirname, 'public'),
    ];
    for (const dir of candidateDirs) {
      if (!fs.existsSync(dir)) continue;
      const entries = fs.readdirSync(dir);
      const apkFile = entries.find((entry) => entry.toLowerCase().endsWith('.apk'));
      if (apkFile) {
        const fullPath = path.join(dir, apkFile);
        const stat = fs.statSync(fullPath);
        if (stat.isFile()) {
          return { filePath: fullPath, filename: apkFile, sizeBytes: stat.size };
        }
      }
    }
    return null;
  };

  app.get('/api/apk-info', (_req, res) => {
    const apk = findLocalApk();
    if (!apk) {
      res.json({ available: false, filename: null, sizeLabel: null, downloadUrl: null });
      return;
    }
    const mb = (apk.sizeBytes / (1024 * 1024)).toFixed(1);
    res.json({
      available: true,
      filename: apk.filename,
      sizeLabel: `${mb} MB`,
      downloadUrl: '/api/download-apk',
    });
  });

  app.get('/api/download-apk', (_req, res) => {
    const apk = findLocalApk();
    if (!apk) {
      res.status(404).json({
        error: 'APK file not uploaded yet. Place your .apk file inside public/downloads/ to enable direct downloads.',
      });
      return;
    }
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.download(apk.filePath, apk.filename);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`CSSPrep server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
