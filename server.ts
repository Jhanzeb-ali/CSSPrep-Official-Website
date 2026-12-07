import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  fetchPlayStoreStats,
  PLAY_STORE_URL,
  resolveBaseUrl,
  type PlayStoreStatsResponse,
} from './lib/playstore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_TTL_MS = 15 * 60 * 1000;
let cachedStats: { data: PlayStoreStatsResponse; expiresAt: number } | null = null;

async function startServer() {
  const app = express();

  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req.headers, req.protocol);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req.headers, req.protocol);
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

  app.get('/app-ads.txt', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public/app-ads.txt'),
      path.resolve(__dirname, 'dist/app-ads.txt'),
    ];
    for (const filePath of candidates) {
      if (fs.existsSync(filePath)) {
        res.type('text/plain').sendFile(filePath);
        return;
      }
    }
    res.type('text/plain').send('google.com, pub-5230345468003186, DIRECT, f08c47fec0942fa0\n');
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
