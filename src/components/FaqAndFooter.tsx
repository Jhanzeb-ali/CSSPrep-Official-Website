import React, { useState } from 'react';
import { ChevronDown, Play, Download, MessageCircle, Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { FAQ_ITEMS, CONVERSION_LINKS } from '../data/cssprepData';
import type { ConversionActionPayload } from './ConversionActionModal';

interface FaqAndFooterProps {
  apkUrl: string;
  onConversionClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    payload: ConversionActionPayload
  ) => void;
}

export const FaqAndFooter: React.FC<FaqAndFooterProps> = ({ apkUrl, onConversionClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* Section H: FAQ Accordion */}
      <section id="faq" className="bg-[#F8FAFC] py-14 sm:py-20 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="sm:text-center">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
              Frequently Asked Questions
            </div>
            <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              Everything Aspirants Ask Before Installing CSSPrep
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#475569]">
              Clear answers on FPSC syllabus coverage, WhatsApp OTP cloud sync, AI essay grading,
              and local PKR payouts.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-[#475569]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <BrandMark variant="dark" size="md" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Pakistan&apos;s All-in-One AI Preparation Companion for FPSC CSS Written
                Examinations and MPT Screening Tests.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={CONVERSION_LINKS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'whatsapp',
                      title: 'CSSPrep WhatsApp Support',
                      url: CONVERSION_LINKS.whatsappUrl,
                      description: 'Chat directly with CSSPrep support on WhatsApp.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {CONVERSION_LINKS.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${CONVERSION_LINKS.supportEmail}`}
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'email',
                      title: 'CSSPrep Support Email',
                      url: CONVERSION_LINKS.supportEmail,
                      description: 'Reach the CSSPrep Help Center via email.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#1E293B] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-blue-400 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-300 shrink-0" aria-hidden="true" />
                  <span className="truncate">{CONVERSION_LINKS.supportEmail}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Platform
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features Ecosystem
                  </a>
                </li>
                <li>
                  <a href="#mpt-syllabus" className="hover:text-white transition-colors">
                    MPT &amp; FPSC Syllabus
                  </a>
                </li>
                <li>
                  <a href="#ai-mentor" className="hover:text-white transition-colors">
                    14-Mode AI Mentor
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Google Play Reviews
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    PKR Pricing Plans
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Download Links */}
            <div className="md:col-span-4">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Get the Android App
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={CONVERSION_LINKS.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'playstore',
                      title: 'Get CSSPrep on Google Play',
                      url: CONVERSION_LINKS.playStoreUrl,
                      description: 'Install CSSPrep from Google Play Store.',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-3 text-sm font-bold text-white hover:bg-[#2563EB] transition-colors"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Google Play Store</span>
                </a>
                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={apkUrl.includes('[YOUR_') ? undefined : `CSSPrep-v${CONVERSION_LINKS.apkVersion}.apk`}
                  onClick={(e) =>
                    onConversionClick(e, {
                      type: 'apk',
                      title: `Download Verified APK (v${CONVERSION_LINKS.apkVersion})`,
                      url: apkUrl,
                      description: `Download verified CSSPrep v${CONVERSION_LINKS.apkVersion} APK for Android 8.0+.`,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-[#1E293B] px-4 py-3 text-sm font-bold text-emerald-300 hover:bg-[#059669] hover:text-white transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Direct Verified APK (v{CONVERSION_LINKS.apkVersion})</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
            <div>
              © 2026 CSSPrep by <span className="text-slate-200 font-semibold">VelaCore</span>.
              Founded by <span className="text-slate-200 font-semibold">Advocate Jhanzeb (Jahanzeb)</span>,
              Tando Ghulam Ali, Sindh, Pakistan.
            </div>
            <div>FPSC CSS Written Examination &amp; MPT Screening Preparation</div>
          </div>
        </div>
      </footer>
    </>
  );
};
