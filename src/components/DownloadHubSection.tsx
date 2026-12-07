import React from 'react';
import {
  Play,
  Download,
  ShieldCheck,
  Cloud,
  Smartphone,
  MessageCircle,
  Mail,
  CheckCircle2,
  Lock,
  Star,
} from 'lucide-react';
import { CONVERSION_LINKS } from '../data/cssprepData';
import type { ConversionActionPayload } from './ConversionActionModal';
import type { PlayStoreStats } from '../types/playstore';

interface DownloadHubSectionProps {
  playStats: PlayStoreStats | null;
  apkUrl: string;
  apkSizeLabel: string | null;
  onConversionClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    payload: ConversionActionPayload
  ) => void;
}

export const DownloadHubSection: React.FC<DownloadHubSectionProps> = ({
  playStats,
  apkUrl,
  apkSizeLabel,
  onConversionClick,
}) => {
  return (
    <section id="download" className="bg-[#0F172A] py-14 sm:py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Official Android Release &amp; Security Hub
          </div>
          <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-white">
            Install CSSPrep via Google Play or Verified Direct APK
          </h2>
          <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-slate-300">
            Both distributions connect to the same passwordless WhatsApp OTP account and automatic
            Cloud Profile Sync—switch phones anytime without losing XP, streaks, or saved notes.
          </p>
        </div>

        {/* Side-by-Side Download Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Google Play Store Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E40AF] text-white">
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                </div>
                {playStats ? (
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    <span>
                      {playStats.totalRatings > 0 ? playStats.ratingDisplay : '5.0'} ·{' '}
                      {playStats.totalRatingsFormatted}{' '}
                      {playStats.totalRatings === 1 ? 'Rating' : 'Ratings'} · v{playStats.version}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs font-bold text-blue-300">Official Play Store Build</span>
                )}
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-white">Google Play Store</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Recommended for most Android users. Supports seamless background app updates and
                native Google Play Billing for Monthly and Annual PKR plans.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Automatic over-the-air updates for new 2026 papers &amp; Dawn feeds</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Play Protect verified with instant Google Play Billing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Passwordless WhatsApp OTP sign-in &amp; cloud backup</span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <a
                href={CONVERSION_LINKS.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  onConversionClick(e, {
                    type: 'playstore',
                    title: 'Google Play Store Download',
                    url: CONVERSION_LINKS.playStoreUrl,
                    description:
                      'Opens the official CSSPrep listing on Google Play Store for Android devices.',
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1E40AF] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#2563EB] transition-colors"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Get it on Google Play</span>
              </a>
            </div>
          </div>

          {/* Direct Verified APK Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-500/35 bg-[#1E293B] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#059669] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs font-bold text-emerald-400 tabular-nums">
                  v{CONVERSION_LINKS.apkVersion} · Android 8.0+ · Verified APK
                </div>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-white">
                Direct Verified APK Installer
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                One-tap direct APK installer built for devices without Play Services or aspirants
                preferring direct package installation with full integrity protection.
              </p>

              {/* Flat Hairline-Divided Trust Specs */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-700 border-y border-slate-700 py-4">
                <div className="pb-3 sm:pb-0 sm:pr-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Smartphone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>WhatsApp OTP</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">Passwordless phone sign-in</p>
                </div>
                <div className="py-3 sm:py-0 sm:px-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Cloud className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                    <span>Cloud Profile Sync</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">XP, streaks &amp; notes synced</p>
                </div>
                <div className="pt-3 sm:pt-0 sm:pl-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Lock className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Anti-Tamper Build</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">Hardened signature check</p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={apkUrl.includes('[YOUR_') ? undefined : `CSSPrep-v${CONVERSION_LINKS.apkVersion}.apk`}
                onClick={(e) =>
                  onConversionClick(e, {
                    type: 'apk',
                    title: `Direct Verified APK (v${CONVERSION_LINKS.apkVersion})`,
                    url: apkUrl,
                    description:
                      `Downloads the official tamper-protected CSSPrep v${CONVERSION_LINKS.apkVersion} APK (Android 8.0+). Sign in via WhatsApp OTP to restore your cloud profile.`,
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#047857] transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  Download Verified APK (v{CONVERSION_LINKS.apkVersion} ·{' '}
                  {apkSizeLabel ?? CONVERSION_LINKS.apkSize})
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* WhatsApp Direct Support & Help Center */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-[#1E293B] p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Human Support &amp; Help Center
              </div>
              <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-white">
                Need Help with Payment, WhatsApp OTP, or Study Setup?
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                Reach the CSSPrep support desk directly on WhatsApp for instant human assistance,
                or email our Help Center for subscription and technical queries.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={CONVERSION_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  onConversionClick(e, {
                    type: 'whatsapp',
                    title: 'WhatsApp Direct Support',
                    url: CONVERSION_LINKS.whatsappUrl,
                    description:
                      'Chat directly with CSSPrep human support on WhatsApp for OTP, billing, or plan upgrades.',
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-bold text-white hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp ({CONVERSION_LINKS.whatsappDisplay})</span>
              </a>

              <a
                href={`mailto:${CONVERSION_LINKS.supportEmail}`}
                onClick={(e) =>
                  onConversionClick(e, {
                    type: 'email',
                    title: 'CSSPrep Support Email',
                    url: CONVERSION_LINKS.supportEmail,
                    description:
                      'Email CSSPrep Help Center support for subscription receipts, campus partnerships, or account inquiries.',
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:border-slate-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-blue-300" aria-hidden="true" />
                <span>Email Support</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
