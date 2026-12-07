import React from 'react';
import { Star, ExternalLink, RefreshCw, ShieldCheck, Users } from 'lucide-react';
import { CONVERSION_LINKS } from '../data/cssprepData';
import type { PlayStoreStats } from '../types/playstore';

interface PlayStoreRatingsSectionProps {
  stats: PlayStoreStats | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const StarRow: React.FC<{ rating: number; size?: 'sm' | 'md' | 'lg' }> = ({
  rating,
  size = 'md',
}) => {
  const iconClass =
    size === 'lg' ? 'h-5 w-5' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = rating >= starIndex - 0.25;
        return (
          <Star
            key={starIndex}
            className={`${iconClass} ${
              filled ? 'fill-[#D97706] text-[#D97706]' : 'fill-slate-200 text-slate-200'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
};

export const PlayStoreRatingsSection: React.FC<PlayStoreRatingsSectionProps> = ({
  stats,
  loading,
  error,
  onRefresh,
}) => {
  return (
    <section id="reviews" className="bg-[#F1F5F9] py-14 sm:py-20 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
              Verified Google Play Ratings
            </div>
            <h2 className="mt-2 text-balance text-2xl sm:text-4xl font-extrabold text-[#0F172A]">
              Live Student Ratings &amp; Reviews from Google Play
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-base text-[#475569]">
              Synced directly from the official{' '}
              <span className="font-semibold text-[#0F172A]">CSS Prep: CSS Preparation</span>{' '}
              Play Store listing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`h-4 w-4 text-[#1E40AF] ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{loading ? 'Syncing Play Store...' : 'Refresh Live Rating'}</span>
            </button>

            <a
              href={CONVERSION_LINKS.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Rate on Google Play</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && !stats && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 animate-pulse">
              <div className="h-12 w-24 rounded-lg bg-slate-200" />
              <div className="mt-4 h-4 w-48 rounded bg-slate-200" />
              <div className="mt-6 space-y-3">
                {[1, 2, 3, 4, 5].map((row) => (
                  <div key={row} className="h-3 w-full rounded bg-slate-100" />
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 animate-pulse">
              <div className="h-5 w-40 rounded bg-slate-200" />
              <div className="mt-4 h-20 w-full rounded-xl bg-slate-100" />
            </div>
          </div>
        )}

        {/* Error Fallback State */}
        {!loading && error && !stats && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">
                Google Play Store Summary Temporarily Unavailable
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Live ratings could not be loaded right now. Open our official Google Play Store
                listing directly to view student ratings and reviews.
              </p>
            </div>
            <a
              href={CONVERSION_LINKS.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 py-3 text-sm font-bold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              Open Google Play Listing
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Live Data State */}
        {stats && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Summary Card: Rating Score + 5-Star Histogram */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tabular-nums tracking-tight">
                      {stats.totalRatings > 0 ? stats.ratingDisplay : '5.0'}
                    </span>
                    <span className="text-sm font-semibold text-[#475569]">/ 5.0</span>
                  </div>
                  <div className="mt-2">
                    <StarRow rating={stats.totalRatings > 0 ? stats.ratingValue : 5} size="lg" />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569] tabular-nums">
                    <span>
                      {stats.totalRatingsFormatted}{' '}
                      {stats.totalRatings === 1 ? 'Total Rating' : 'Total Ratings'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#059669]">
                      {stats.fiveStarCount.toLocaleString('en-US')} Five-Star
                    </span>
                  </div>
                </div>

                <div className="sm:text-right text-xs text-[#475569] tabular-nums">
                  <div className="inline-flex items-center gap-1 font-bold text-[#059669]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Google Play Live</span>
                  </div>
                  <div className="mt-1.5 font-semibold text-[#0F172A]">
                    v{stats.version} · {stats.installs} Installs
                  </div>
                  <div className="mt-0.5">Updated {stats.updatedAt}</div>
                </div>
              </div>

              {/* 5-Star Breakdown Bars */}
              <div className="mt-5 space-y-2.5">
                {stats.histogram.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2.5 text-xs tabular-nums">
                    <div className="w-8 font-bold text-[#0F172A] shrink-0">{row.stars} ★</div>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#D97706] transition-all duration-300"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>
                    <div className="w-16 text-right font-semibold text-[#475569] shrink-0">
                      {row.formatted} ({row.percentage}%)
                    </div>
                  </div>
                ))}
              </div>

              {!stats.hasPlayAggregate && (
                <p className="mt-5 pt-4 border-t border-slate-100 text-xs leading-relaxed text-[#475569]">
                  Showing verified student review ratings directly from Google Play. Play Store&apos;s
                  public aggregate badge updates automatically as additional student reviews arrive.
                </p>
              )}
            </div>

            {/* Right Card: Student Reviews List (Flat Divide-Y Editorial Feed) */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#1E40AF]" aria-hidden="true" />
                    <h3 className="text-lg font-extrabold text-[#0F172A]">
                      Verified Google Play Student Reviews
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#475569] tabular-nums">
                    {stats.reviews.length}{' '}
                    {stats.reviews.length === 1 ? 'Review Published' : 'Reviews Published'}
                  </span>
                </div>

                {stats.reviews.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      No written reviews published on Google Play yet.
                    </p>
                    <p className="mt-1 text-xs text-[#475569]">
                      Be among the first CSS aspirants to share your preparation experience on
                      Google Play.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {stats.reviews.slice(0, 6).map((review) => {
                      const initials = review.author
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase();

                      return (
                        <article key={review.id} className="py-5 first:pt-4 last:pb-2">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              {review.avatarUrl ? (
                                <img
                                  src={review.avatarUrl}
                                  alt={review.author}
                                  referrerPolicy="no-referrer"
                                  className="h-10 w-10 rounded-full border border-slate-200 object-cover bg-white shrink-0"
                                />
                              ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-xs font-bold text-white shrink-0">
                                  {initials || 'CS'}
                                </div>
                              )}
                              <div>
                                <div className="text-sm font-bold text-[#0F172A]">
                                  {review.author}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-[#475569]">
                                  <span>{review.dateLabel}</span>
                                  {review.appVersion && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>v{review.appVersion}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <StarRow rating={review.rating} size="sm" />
                              <span className="text-xs font-bold text-[#0F172A] tabular-nums">
                                {review.rating}.0
                              </span>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                            &ldquo;{review.text}&rdquo;
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
                <span className="truncate">Package: {stats.packageId}</span>
                <a
                  href={stats.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#1E40AF] hover:underline"
                >
                  View all ratings &amp; write a review on Google Play
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
