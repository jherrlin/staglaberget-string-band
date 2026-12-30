import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

export const GIGS_STALE_TIME = 5 * 60 * 1000;

/**
 * The site is prerendered, so a page loaded straight from the static host
 * contains the gigs as they were at build time. If that data is older than
 * GIGS_STALE_TIME (or the build-time fetch failed), re-run the route loaders
 * in the browser so visitors always see the current schedule.
 */
export function useRefreshStaleGigs(fetchedAt: number) {
  const router = useRouter();
  useEffect(() => {
    if (Date.now() - fetchedAt > GIGS_STALE_TIME) {
      router.invalidate();
    }
  }, [fetchedAt, router]);
}
