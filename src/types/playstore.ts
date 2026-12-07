export interface HistogramEntry {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
  formatted: string;
  percentage: number;
}

export interface PlayStoreReview {
  id: string;
  author: string;
  avatarUrl: string | null;
  rating: number;
  text: string;
  dateLabel: string;
  appVersion: string | null;
}

export interface PlayStoreStats {
  appName: string;
  packageId: string;
  playStoreUrl: string;
  version: string;
  installs: string;
  updatedAt: string;
  ratingValue: number;
  ratingDisplay: string;
  totalRatings: number;
  totalRatingsFormatted: string;
  totalReviews: number;
  fiveStarCount: number;
  hasPlayAggregate: boolean;
  histogram: HistogramEntry[];
  reviews: PlayStoreReview[];
  fetchedAt: string;
}
