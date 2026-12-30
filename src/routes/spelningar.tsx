import { createFileRoute } from "@tanstack/react-router";
import {
  fetchGigs,
  formatGigDate,
  formatGigTime,
  type Gig,
} from "#/features/gigs/api";
import {
  GIGS_STALE_TIME,
  useRefreshStaleGigs,
} from "#/features/gigs/useRefreshStaleGigs";

export const Route = createFileRoute("/spelningar")({
  loader: () => fetchGigs(),
  staleTime: GIGS_STALE_TIME,
  component: RouteComponent,
});

function GigList({ gigs }: { gigs: Gig[] }) {
  return (
    <section className="grid gap-2 mt-4 text-lg text-white montserrat">
      {gigs.map((gig, i) => (
        <article
          key={gig.id}
          className="rise-in rounded-2xl mb-3 mt-3"
          style={{ animationDelay: `${Math.min(i, 10) * 90 + 80}ms` }}
        >
          <h3 className="mb-1 font-extrabold montserrat text-white text-xl">
            {gig.venue} {gig.city}
          </h3>
          <p className="m-0 text-sm montserrat text-white font-extrabold first-letter:uppercase">
            {formatGigDate(gig.date)}
            {formatGigTime(gig) && `, ${formatGigTime(gig)}`}
          </p>
          {gig.description && <p>{gig.description}</p>}
        </article>
      ))}
    </section>
  );
}

function RouteComponent() {
  const { upcoming, past, fetchedAt, error } = Route.useLoaderData();
  useRefreshStaleGigs(fetchedAt);

  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-5xl font-extrabold text-white">
          Spelschema
        </h2>

        {error ? (
          <p className="mt-4 text-lg text-white montserrat">
            Spelschemat kunde inte laddas just nu. Försök igen om en stund eller
            följ oss på Instagram.
          </p>
        ) : (
          <>
            <h3 className="mt-8 text-3xl font-extrabold text-white montserrat italic uppercase">
              Kommande
            </h3>
            {upcoming.length > 0 ? (
              <GigList gigs={upcoming} />
            ) : (
              <p className="mt-4 text-lg text-white montserrat">
                Inga inbokade spelningar just nu.
              </p>
            )}

            {past.length > 0 && (
              <>
                <h3 className="mt-8 text-3xl font-extrabold text-white montserrat italic uppercase">
                  Tidigare
                </h3>
                <GigList gigs={past} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
