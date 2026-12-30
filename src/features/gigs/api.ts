import extraInfo from "./data/gigs.json";

export const GIGS_API_URL =
  "https://manage-a-band.com/api/v1/bands/9fc1c17a-bbf1-3efd-8a63-fed79bd48f2e/gigs";

/** One gig as returned by the manage-a-band API. */
type ApiGig = {
  id: string;
  date: string; // "2026-04-25"
  startTime?: string; // "15:00"
  endTime?: string; // "16:00"
  startsAt?: string; // ISO timestamp with offset
  endsAt?: string;
  venue: string; // "Tyrolen, Blädinge"
  past: boolean;
};

type ApiResponse = {
  band: { id: string; name: string; timeZone: string };
  gigs: ApiGig[];
};

/** A gig as used by the site. */
export type Gig = {
  id: string;
  date: string;
  startTime?: string;
  endTime?: string;
  venue: string;
  city?: string;
  past: boolean;
  description?: string;
};

export type GigsData = {
  upcoming: Gig[]; // soonest first
  past: Gig[]; // most recent first
  /** "server" = fetched at build time (prerender), "browser" = fetched live. */
  fetchedIn: "server" | "browser";
  error: boolean;
};

/**
 * The API has no description field, so descriptions are kept in
 * data/gigs.json and matched on date.
 */
const descriptionsByDate = new Map(
  extraInfo
    .filter((g) => g.description)
    .map((g) => [g.date, g.description] as const),
);

/** "Tyrolen, Blädinge" -> { venue: "Tyrolen", city: "Blädinge" } */
function splitVenue(raw: string): { venue: string; city?: string } {
  const i = raw.lastIndexOf(",");
  if (i === -1) return { venue: raw.trim() };
  return { venue: raw.slice(0, i).trim(), city: raw.slice(i + 1).trim() };
}

function toGig(g: ApiGig): Gig {
  return {
    id: g.id,
    date: g.date,
    startTime: g.startTime,
    endTime: g.endTime,
    ...splitVenue(g.venue),
    past: g.past,
    description: descriptionsByDate.get(g.date),
  };
}

export async function fetchGigs(): Promise<GigsData> {
  const fetchedIn = typeof window === "undefined" ? "server" : "browser";
  try {
    const res = await fetch(GIGS_API_URL);
    if (!res.ok) throw new Error(`Gigs API responded ${res.status}`);
    const data: ApiResponse = await res.json();
    const gigs = data.gigs
      .map(toGig)
      .sort((a, b) => a.date.localeCompare(b.date));
    return {
      upcoming: gigs.filter((g) => !g.past),
      past: gigs.filter((g) => g.past).reverse(),
      fetchedIn,
      error: false,
    };
  } catch (e) {
    console.error("Could not fetch gigs", e);
    return { upcoming: [], past: [], fetchedIn, error: true };
  }
}

/** "2026-04-25" -> "lördag 25 april 2026" */
export function formatGigDate(date: string): string {
  return new Intl.DateTimeFormat("sv-SE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/** "15:00–16:00", "15:00" or "" */
export function formatGigTime(gig: Gig): string {
  if (gig.startTime && gig.endTime) return `${gig.startTime}–${gig.endTime}`;
  return gig.startTime ?? "";
}
