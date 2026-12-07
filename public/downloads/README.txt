Place your official CSSPrep Android .apk file (for example: CSSPrep-v1.3.0.apk) inside this folder:
public/downloads/

Once any .apk file is inside this folder, clicking "Download Verified APK (Direct)" anywhere on the website will automatically start downloading it via /api/download-apk with proper Android APK headers.

Alternatively, if your APK is hosted externally (e.g. GitHub Releases, Cloudflare R2, or Firebase Storage), paste the direct .apk URL into `directApkUrl` in `src/data/cssprepData.ts`.
