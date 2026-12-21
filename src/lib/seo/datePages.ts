/**
 * Indexing policy for dated puzzle pages (words-001 step 2).
 *
 * Canonical URL for the default pack is /daily/{date}; /packs/daily/{date}
 * only points its canonical there and is never in the sitemap.
 * Other packs' dated pages (/packs/{slug}/{date}) and /daily/{date} stay
 * indexable for the last RECENT_DAYS days; older pages get noindex,follow
 * and are left out of the sitemap (still playable).
 * Pages with GSC/Bing impressions in the 90 days before 2026-12-21 are kept.
 */
export const RECENT_DAYS = 7;

/** "{packId}/{date}" — packId "daily" = the /daily/{date} page. */
export const INDEX_EXCEPTIONS = new Set([
  "cities/2026-10-19",
  "cities/2026-08-18",
  "nature/2026-08-22",
  "nature/2026-08-18",
  "history/2026-11-09",
  "daily/2026-09-06",
  "daily/2026-11-30",
]);

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** True when the dated page should be indexable (and in the sitemap). */
export function isIndexableDatePage(
  packId: string,
  date: string,
  today: string
): boolean {
  if (date > today) return false;
  if (date >= addDays(today, -(RECENT_DAYS - 1))) return true;
  return INDEX_EXCEPTIONS.has(`${packId}/${date}`);
}
