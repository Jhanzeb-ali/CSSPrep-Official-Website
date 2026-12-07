import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Download,
  MessageCircle,
  Play,
  CalendarClock,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { CONVERSION_LINKS, TRUST_METRICS } from '../data/cssprepData';
import type { ConversionActionPayload } from './ConversionActionModal';
import type { PlayStoreStats } from '../types/playstore';

interface HeroSectionProps {
  playStats: PlayStoreStats | null;
  apkUrl: string;
  apkSizeLabel: string | null;
  onConversionClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    payload: ConversionActionPayload
  ) => void;
}

function getNextCssExamTarget(): { targetDate: Date; cycleLabel: string } {
  const now = new Date();
  let targetYear = now.getFullYear();
  let candidate = new Date(Date.UTC(targetYear, 1, 15, 4, 0, 0));
  if (now.getTime() >= candidate.getTime()) {
    targetYear += 1;
    candidate = new Date(Date.UTC(targetYear, 1, 15, 4, 0, 0));
  }
  return {
    targetDate: candidate,
    cycleLabel: `CSS-${targetYear} Written Exam · Feb ${targetYear}`,
  };
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  cycleLabel: string;
}

function calculateCountdown(): CountdownState {
  const { targetDate, cycleLabel } = getNextCssExamTarget();
  const diffMs = Math.max(0, targetDate.getTime() - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, cycleLabel };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  playStats,
  apkUrl,
  apkSizeLabel,
  onConversionClick,
}) => {
  const [countdown, setCountdown] = useState<CountdownState>(() => calculateCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="top" className="relative bg-[#F8FAFC] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Proposition & Action Cluster */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
              <ShieldCheck className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>100% FPSC CSS &amp; MPT Syllabus Compliant</span>
            </p>

            <h1 className="mt-3.5 text-balance text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.08] text-[#0F172A]">
              Master FPSC CSS &amp; MPT with Pakistan&apos;s Smartest AI Study Companion.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#475569]">
              Replace scattered PDFs, outdated notes, and expensive academies. Prepare with
              2016–2026 solved past papers, official 2022–2026 MPT 200-MCQ timed simulators, a
              14-mode Gemini AI CSS Mentor, daily Dawn editorial briefs, and smart streak tracking
              — all in one secure Android app.
            </p>

            {/* Triple Action CTA Cluster */}
            <div className="mt-7 flex flex-col gap-3.5">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={CONVERSION_LINKS.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'playstore',
                      title: 'Get CSSPrep on Google Play',
                      url: CONVERSION_LINKS.playStoreUrl,
                      description:
                        'Install the official CSSPrep Android app via Google Play Store with automatic updates and Play Billing support.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1E40AF] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Get it on Google Play</span>
                </a>

                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={apkUrl.includes('[YOUR_') ? undefined : `CSSPrep-v${CONVERSION_LINKS.apkVersion}.apk`}
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'apk',
                      title: `Download Verified CSSPrep APK (v${CONVERSION_LINKS.apkVersion})`,
                      url: apkUrl,
                      description:
                        `Direct verified Android 8.0+ APK installer (v${CONVERSION_LINKS.apkVersion}) with tamper-protected integrity verification and Cloud Profile Sync.`,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#059669] bg-white px-5 py-3.5 text-sm font-bold text-[#059669] hover:bg-[#ECFDF5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Download Verified APK (v{CONVERSION_LINKS.apkVersion} ·{' '}
                    {apkSizeLabel ?? CONVERSION_LINKS.apkSize})
                  </span>
                </a>

                <a
                  href={CONVERSION_LINKS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'whatsapp',
                      title: 'Instant WhatsApp Support',
                      url: CONVERSION_LINKS.whatsappUrl,
                      description:
                        'Connect directly with the CSSPrep support team on WhatsApp for payment, OTP, or study guidance.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-[#0F172A] hover:border-slate-400 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>WhatsApp Support</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5 text-[#059669]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Android 8.0+ · Tamper-Protected Build
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>WhatsApp: {CONVERSION_LINKS.whatsappDisplay}</span>
                {playStats && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <a
                      href="#reviews"
                      className="inline-flex items-center gap-1 font-bold text-[#0F172A] hover:text-[#1E40AF] transition-colors tabular-nums"
                    >
                      <Star
                        className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                        aria-hidden="true"
                      />
                      <span>
                        {playStats.totalRatings > 0 ? playStats.ratingDisplay : '5.0'} on Google
                        Play ({playStats.totalRatingsFormatted}{' '}
                        {playStats.totalRatings === 1 ? 'Rating' : 'Ratings'})
                      </span>
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Live FPSC Exam Countdown */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="inline-flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    Live FPSC Exam Countdown
                  </span>
                </div>
                <span className="text-xs font-medium text-[#475569]">{countdown.cycleLabel}</span>
              </div>

              <div className="mt-3.5 grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  { label: 'Days', value: String(countdown.days) },
                  { label: 'Hours', value: pad(countdown.hours) },
                  { label: 'Mins', value: pad(countdown.minutes) },
                  { label: 'Secs', value: pad(countdown.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-[#0F172A] px-2 py-2.5 sm:py-3 text-center text-white"
                  >
                    <div className="font-mono text-lg sm:text-2xl font-bold tabular-nums tracking-tight text-white">
                      {unit.value}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-amber-400">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Phone + Promo Composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6">
                {/* Primary Android Device Frame */}
                <div className="sm:col-span-7 flex justify-center">
                  <div className="w-full max-w-[275px] sm:max-w-[295px] rounded-[2.2rem] border-[7px] border-[#0F172A] bg-[#0F172A] shadow-2xl overflow-hidden">
                    <img
                      src="/assets/cssprep/cssprep-home.png"
                      alt="CSSPrep Android dashboard showing CSS Community, Practice MCQs, Timed MPT Test, Syllabus, Past Papers, CSS Essays, News & Vocab, and Study Planner"
                      className="w-full h-auto block"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Editorial Companion Overview (Clean, Un-cluttered) */}
                <div className="sm:col-span-5 flex flex-col gap-5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <img
                      src="/assets/cssprep/cssprep-feature-card.png"
                      alt="CSSPrep multi-screen feature overview including FPSC PDF syllabus, AI Mentor, Study Planner, and Essay Dossiers"
                      className="w-full h-auto block"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-[#475569]">MPT &amp; Topic Bank</dt>
                      <dd className="font-bold text-[#0F172A] tabular-nums">10,000+ MCQs</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-[#475569]">Gemini AI Mentor</dt>
                      <dd className="font-bold text-[#1E40AF] tabular-nums">14 Modes</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <dt className="text-[#475569]">Rank Progression</dt>
                      <dd className="font-bold text-[#059669] tabular-nums">50 CSP Levels</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Metrics Bar */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.value} className="p-5 sm:p-6">
                <div className="text-xl sm:text-2xl font-extrabold text-[#1E40AF] tabular-nums tracking-tight">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[#0F172A]">{metric.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
