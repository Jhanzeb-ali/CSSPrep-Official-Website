import React, { useState } from 'react';
import { Check, Minus, Gift, ArrowRight } from 'lucide-react';
import { PRICING_TIERS, COMPARISON_ROWS, CONVERSION_LINKS } from '../data/cssprepData';
import type { ConversionActionPayload } from './ConversionActionModal';

interface PricingSectionProps {
  onConversionClick: (
    e: React.MouseEvent<HTMLAnchorElement>,
    payload: ConversionActionPayload
  ) => void;
}

type MobilePlanKey = 'free' | 'basic' | 'premium' | 'premiumPlus';

export const PricingSection: React.FC<PricingSectionProps> = ({ onConversionClick }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [mobileComparePlan, setMobileComparePlan] = useState<MobilePlanKey>('premium');

  const formatPkr = (amount: number) => {
    return `PKR ${amount.toLocaleString('en-PK')}`;
  };

  const renderCell = (val: string | boolean, emphasize?: boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Included</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Minus className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Not included</span>
        </span>
      );
    }
    return (
      <span
        className={`tabular-nums ${
          emphasize ? 'font-bold text-[#0F172A]' : 'font-medium text-[#475569]'
        }`}
      >
        {val}
      </span>
    );
  };

  return (
    <section id="pricing" className="bg-white py-14 sm:py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
              Transparent PKR Pricing
            </div>
            <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              Academy-Grade CSS Preparation at Transparent PKR Plans
            </h2>
            <p className="mt-3 text-[15px] sm:text-lg leading-relaxed text-[#475569]">
              Start forever free or upgrade for solved 2016–2026 written papers, AI essay rubric
              grading, and unlimited multimodal AI mentoring.
            </p>
          </div>

          {/* Monthly / Annual Billing Toggle */}
          <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-2 shrink-0">
            <div
              role="group"
              aria-label="Billing frequency"
              className="flex w-full sm:w-auto items-center rounded-xl border border-slate-200 bg-[#F1F5F9] p-1"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`flex-1 sm:flex-initial rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-[#1E40AF] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <span>Annual</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] sm:text-[11px] font-bold ${
                    billingCycle === 'annual'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-emerald-100 text-[#059669]'
                  }`}
                >
                  2 Mo Free
                </span>
              </button>
            </div>
            <div className="text-xs font-semibold text-[#059669] sm:text-left lg:text-right">
              Save up to PKR 10,000 / year on Annual billing
            </div>
          </div>
        </div>

        {/* 4 Subscription Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.highlighted === 'popular';
            const isUltimate = tier.highlighted === 'ultimate';
            const displayPrice =
              billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl p-6 ${
                  isPopular
                    ? 'border-2 border-[#1E40AF] bg-[#EFF6FF]/40 shadow-sm'
                    : isUltimate
                      ? 'border-2 border-[#D97706] bg-[#0F172A] text-white shadow-md'
                      : 'border border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[24px]">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isUltimate
                          ? 'text-amber-400'
                          : isPopular
                            ? 'text-[#1E40AF]'
                            : 'text-[#475569]'
                      }`}
                    >
                      {tier.subtitle}
                    </span>
                    {tier.badge && (
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold whitespace-nowrap shrink-0 ${
                          tier.badgeTone === 'gold'
                            ? 'bg-[#D97706] text-white'
                            : 'bg-[#1E40AF] text-white'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-3 text-xl font-extrabold ${
                      isUltimate ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <div
                    className={`mt-4 pb-5 border-b ${
                      isUltimate ? 'border-slate-700' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl font-extrabold tabular-nums tracking-tight ${
                          isUltimate ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {formatPkr(displayPrice)}
                      </span>
                      {displayPrice > 0 && (
                        <span
                          className={`text-xs font-semibold ${
                            isUltimate ? 'text-slate-300' : 'text-[#475569]'
                          }`}
                        >
                          / {billingCycle === 'annual' ? 'year' : 'month'}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 min-h-[20px] text-xs font-semibold tabular-nums">
                      {displayPrice === 0 ? (
                        <span className="text-[#059669]">No credit card required</span>
                      ) : billingCycle === 'annual' ? (
                        <span className={isUltimate ? 'text-emerald-400' : 'text-[#059669]'}>
                          Save {formatPkr(tier.annualSavings)} vs monthly
                        </span>
                      ) : (
                        <span className={isUltimate ? 'text-slate-300' : 'text-[#475569]'}>
                          Or {formatPkr(tier.annualPrice)} / year (2 months free)
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isUltimate
                              ? 'text-amber-400'
                              : isPopular
                                ? 'text-[#1E40AF]'
                                : 'text-[#059669]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isUltimate ? 'text-slate-200' : 'text-[#0F172A]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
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
                        title: `${tier.name} — ${formatPkr(displayPrice)}${displayPrice > 0 ? ` / ${billingCycle === 'annual' ? 'yr' : 'mo'}` : ''}`,
                        url: CONVERSION_LINKS.playStoreUrl,
                        description: `Activate ${tier.name} directly inside the CSSPrep Android app via Google Play Billing or local Pakistani payment support.`,
                      })
                    }
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-colors whitespace-nowrap ${
                      isUltimate
                        ? 'bg-[#D97706] text-white hover:bg-[#B45309]'
                        : isPopular
                          ? 'bg-[#1E40AF] text-white hover:bg-[#2563EB]'
                          : 'border border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Referral & Campus Ambassador Callout */}
        <div className="mt-8 rounded-2xl border border-[#1E40AF]/20 bg-[#EFF6FF] p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E40AF] text-white">
                <Gift className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  20% Referral Discount (Up to PKR 2,000 Off) &amp; Campus Ambassador Rewards
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  Apply any valid referral or campus ambassador code inside CSSPrep to unlock{' '}
                  <strong className="text-[#0F172A]">20% off (up to PKR 2,000)</strong> on eligible
                  paid plans. Ambassadors &amp; referring aspirants earn PKR payouts via{' '}
                  <strong className="text-[#0F172A]">
                    Easypaisa, JazzCash, Raast, SadaPay, NayaPay, and Bank Transfer
                  </strong>
                  .
                </p>
              </div>
            </div>
            <a
              href={CONVERSION_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                onConversionClick(e, {
                  type: 'whatsapp',
                  title: 'Campus Ambassador & Referral Desk',
                  url: CONVERSION_LINKS.whatsappUrl,
                  description:
                    'Message CSSPrep support on WhatsApp to apply for the Campus Ambassador Program or verify referral payout details.',
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E40AF] bg-white px-4 py-2.5 text-sm font-bold text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Join Ambassador Program
            </a>
          </div>
        </div>

        {/* Full Feature Comparison Matrix (Mobile Plan Switcher + Desktop Table) */}
        <div className="mt-12">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
            Complete Plan Feature Comparison
          </h3>
          <p className="mt-1 text-sm text-[#475569]">
            Compare AI message quotas, solved past papers, MPT simulations, and profile badges.
          </p>

          {/* Mobile Comparison Selector (<768px — Zero Horizontal Scroll Needed) */}
          <div className="mt-5 md:hidden rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="grid grid-cols-4 border-b border-slate-200 bg-[#F8FAFC] p-1 gap-1">
              {(
                [
                  { key: 'free', label: 'Free' },
                  { key: 'basic', label: 'Basic' },
                  { key: 'premium', label: 'Premium' },
                  { key: 'premiumPlus', label: 'Plus' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setMobileComparePlan(opt.key)}
                  className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                    mobileComparePlan === opt.key
                      ? 'bg-[#1E40AF] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="divide-y divide-slate-100">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                >
                  <span className="font-semibold text-[#0F172A]">{row.dimension}</span>
                  <div className="text-right shrink-0">
                    {renderCell(
                      row[mobileComparePlan],
                      mobileComparePlan === 'premium' || mobileComparePlan === 'premiumPlus'
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Comparison Table (md+) */}
          <div className="hidden md:block mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold uppercase tracking-wider text-[#475569]">
                  <th className="py-4 px-5">Feature / Capability</th>
                  <th className="py-4 px-4">Free Aspirant</th>
                  <th className="py-4 px-4">CSS Basic</th>
                  <th className="py-4 px-4 text-[#1E40AF]">CSS Premium</th>
                  <th className="py-4 px-4 text-[#B45309]">CSS Premium Plus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-[#F8FAFC]/80 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-[#0F172A]">{row.dimension}</td>
                    <td className="py-3.5 px-4">{renderCell(row.free)}</td>
                    <td className="py-3.5 px-4">{renderCell(row.basic)}</td>
                    <td className="py-3.5 px-4 bg-[#EFF6FF]/35">
                      {renderCell(row.premium, true)}
                    </td>
                    <td className="py-3.5 px-4 bg-amber-50/40">
                      {renderCell(row.premiumPlus, true)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
