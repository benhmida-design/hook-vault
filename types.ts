export interface Hook {
  category: string;
  platform: string;
  template: string;
  virality_score: string;
}

export type PlatformFilter = 'All' | 'Twitter' | 'LinkedIn' | 'TikTok';
