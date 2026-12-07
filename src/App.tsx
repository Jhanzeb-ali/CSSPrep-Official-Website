import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemSection } from './components/EcosystemSection';
import { AiMentorSection } from './components/AiMentorSection';
import { GamificationCommunitySection } from './components/GamificationCommunitySection';
import { PlayStoreRatingsSection } from './components/PlayStoreRatingsSection';
import { PricingSection } from './components/PricingSection';
import { DownloadHubSection } from './components/DownloadHubSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import {
  ConversionActionModal,
  type ConversionActionPayload,
} from './components/ConversionActionModal';
import { CONVERSION_LINKS } from './data/cssprepData';
import type { PlayStoreStats } from './types/playstore';

interface ApkInfo {
  available: boolean;
  filename: string | null;
  sizeLabel: string | null;
  downloadUrl: string | null;
}

export default function App() {
  const [activeAction, setActiveAction] = useState<ConversionActionPayload | null>(null);
  const [playStats, setPlayStats] = useState<PlayStoreStats | null>(null);
  const [playStatsLoading, setPlayStatsLoading] = useState<boolean>(true);
  const [playStatsError, setPlayStatsError] = useState<string | null>(null);
  const [apkInfo, setApkInfo] = useState<ApkInfo | null>(null);

  const loadPlayStats = useCallback(async (forceRefresh = false) => {
    setPlayStatsLoading(true);
    setPlayStatsError(null);
    try {
      const res = await fetch(
        forceRefresh ? '/api/playstore-stats?refresh=1' : '/api/playstore-stats'
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as PlayStoreStats;
      setPlayStats(data);
    } catch (err) {
      setPlayStatsError(err instanceof Error ? err.message : 'Failed to fetch ratings');
    } finally {
      setPlayStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteFeatureImg = `${window.location.origin}/assets/cssprep/cssprep-feature-card.png`;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = currentUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = currentUrl;

    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) ogImage.content = absoluteFeatureImg;

    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = absoluteFeatureImg;
  }, []);

  useEffect(() => {
    void loadPlayStats(false);
    void fetch('/api/apk-info')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ApkInfo | null) => {
        if (data?.available) {
          setApkInfo(data);
        }
      })
      .catch(() => {});
  }, [loadPlayStats]);

  const resolvedApkUrl =
    apkInfo?.available && apkInfo.downloadUrl
      ? apkInfo.downloadUrl
      : CONVERSION_LINKS.directApkUrl;

  const handleConversionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    payload: ConversionActionPayload
  ) => {
    if (payload.url.includes('[YOUR_')) {
      e.preventDefault();
      setActiveAction(payload);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection
          playStats={playStats}
          apkUrl={resolvedApkUrl}
          apkSizeLabel={apkInfo?.sizeLabel ?? null}
          onConversionClick={handleConversionClick}
        />
        <EcosystemSection />
        <AiMentorSection />
        <GamificationCommunitySection />
        <PlayStoreRatingsSection
          stats={playStats}
          loading={playStatsLoading}
          error={playStatsError}
          onRefresh={() => void loadPlayStats(true)}
        />
        <PricingSection onConversionClick={handleConversionClick} />
        <DownloadHubSection
          playStats={playStats}
          apkUrl={resolvedApkUrl}
          apkSizeLabel={apkInfo?.sizeLabel ?? null}
          onConversionClick={handleConversionClick}
        />
      </main>
      <FaqAndFooter
        apkUrl={resolvedApkUrl}
        onConversionClick={handleConversionClick}
      />

      <ConversionActionModal action={activeAction} onClose={() => setActiveAction(null)} />
    </div>
  );
}
