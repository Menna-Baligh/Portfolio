export interface AchievementEntry {
  id: string;
  title: string;
  issuer?: string;
  date?: string;
  description?: string;
}

/**
 * Competition achievements are intentionally withheld until final selection
 * is confirmed by the portfolio owner.
 */
export const achievements: AchievementEntry[] = [];
