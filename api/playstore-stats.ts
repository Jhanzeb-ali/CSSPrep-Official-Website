import {
  fetchPlayStoreStats,
  PLAY_STORE_URL,
  type PlayStoreStatsResponse,
} from '../lib/playstore';

interface VercelReq {
  query?: Record<string, string | string[] | undefined>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

const CACHE_TTL_MS = 15 * 60 * 1000;
let warmCache: { data: PlayStoreStatsResponse; expiresAt: number } | null = null;

export default async function handler(req: VercelReq, res: VercelRes) {
  const refreshParam = req.query?.refresh;
  const forceRefresh = refreshParam === '1' || (Array.isArray(refreshParam) && refreshParam[0] === '1');

  if (!forceRefresh && warmCache && Date.now() < warmCache.expiresAt) {
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    res.status(200).json(warmCache.data);
    return;
  }

  try {
    const stats = await fetchPlayStoreStats();
    warmCache = { data: stats, expiresAt: Date.now() + CACHE_TTL_MS };
    res.setHeader(
      'Cache-Control',
      forceRefresh ? 'no-store' : 'public, s-maxage=900, stale-while-revalidate=3600'
    );
    res.status(200).json(stats);
  } catch (error) {
    if (warmCache) {
      res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=1800');
      res.status(200).json(warmCache.data);
      return;
    }

    res.status(502).json({
      error: 'Unable to reach Google Play Store right now.',
      details: error instanceof Error ? error.message : 'Unknown error',
      playStoreUrl: PLAY_STORE_URL,
    });
  }
}
