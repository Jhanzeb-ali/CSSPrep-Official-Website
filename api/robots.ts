import { resolveBaseUrl } from '../lib/playstore';

interface VercelReq {
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
}

export default function handler(req: VercelReq, res: VercelRes) {
  const baseUrl = resolveBaseUrl(req.headers ?? {});
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=86400');
  res.status(200).send(
    [
      'User-agent: *',
      'Allow: /',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n')
  );
}
