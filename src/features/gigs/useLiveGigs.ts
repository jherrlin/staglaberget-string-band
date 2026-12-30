import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import type { GigsData } from "./api";

/** How long gigs fetched in the browser are reused when navigating. */
export const GIGS_STALE_TIME = 5 * 60 * 1000;

/**
 * The site is prerendered, so the HTML a visitor first receives contains the
 * gigs as they were at build time. As soon as the page has loaded in the
 * browser, re-run the route loaders so the gigs are fetched live from
 * manage-a-band. The build-time gigs are shown until the fresh ones arrive.
 *
 * Data that was already fetched in the browser (client-side navigation, or
 * after this refresh) is left alone, so this runs once per visit.
 */
export function useLiveGigs(fetchedIn: GigsData["fetchedIn"]) {
  const router = useRouter();
  useEffect(() => {
    if (fetchedIn === "server") {
      router.invalidate();
    }
  }, [fetchedIn, router]);
}
