import fs from 'fs';
import path from 'path';

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

export default function handler(_req: unknown, res: VercelRes) {
  const candidateDirs = [
    path.resolve(process.cwd(), 'public/downloads'),
    path.resolve(process.cwd(), 'dist/downloads'),
  ];

  for (const dir of candidateDirs) {
    if (!fs.existsSync(dir)) continue;
    const entries = fs.readdirSync(dir);
    const apkFile = entries.find((entry) => entry.toLowerCase().endsWith('.apk'));
    if (apkFile) {
      const fullPath = path.join(dir, apkFile);
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) {
        const mb = (stat.size / (1024 * 1024)).toFixed(1);
        res.setHeader('Cache-Control', 'public, s-maxage=3600');
        res.status(200).json({
          available: true,
          filename: apkFile,
          sizeLabel: `${mb} MB`,
          downloadUrl: `/downloads/${apkFile}`,
        });
        return;
      }
    }
  }

  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  res.status(200).json({
    available: false,
    filename: null,
    sizeLabel: null,
    downloadUrl: null,
  });
}
