import { createFileRoute, Link } from "@tanstack/react-router";
import { fetchGigs, formatGigDate, formatGigTime } from "#/features/gigs/api";
import { GIGS_STALE_TIME, useLiveGigs } from "#/features/gigs/useLiveGigs";
import { FACEBOOK_URL, INSTAGRAM_URL } from "#/lib/social";

export const Route = createFileRoute("/")({
  loader: () => fetchGigs(),
  staleTime: GIGS_STALE_TIME,
  component: App,
});

function App() {
  const { upcoming, fetchedIn } = Route.useLoaderData();
  useLiveGigs(fetchedIn);

  return (
    <div className="flex flex-col items-center">
      <div className="gradient w-full">
        <section className="relative overflow-hidden mt-4 mb-4">
          <img
            src="/images/logotyp_staglaberget_vit_medium.png"
            alt="Staglaberget string band logo"
            className="mx-auto max-h-60 sm:max-h-100"
          />

          <div className="absolute top-0 left-0 ml-4 flex flex-col gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="circle w-14 h-14 sm:h-18 sm:w-18 bg-black flex items-center justify-center hover:bg-[var(--stagla-orange)] transition-colors duration-300"
            >
              <img
                src="/images/instagram_white.png"
                alt="Följ Staglaberget String Band på Instagram"
                className="h-8 sm:h-10"
              />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="circle w-14 h-14 sm:h-18 sm:w-18 bg-black flex items-center justify-center hover:bg-[var(--stagla-orange)] transition-colors duration-300"
            >
              <img
                src="/images/facebook_white.svg"
                alt="Följ Staglaberget String Band på Facebook"
                className="h-8 sm:h-10"
              />
            </a>
          </div>
        </section>
      </div>
      <div className="rise-in text-center max-w-4xl">
        <div className="relative">
          <img
            className="w-full h-auto"
            src="/images/vit_bakgrund.jpg"
            alt="Staglaberget string band"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="sb-badge mt-14 gradient-orange">
              <div className="sb-badge-text montserrat [text-shadow:2px_2px_4px_rgba(189,80,32,1)]">
                <Link to="/boka-oss" className="text-white no-underline">
                  <b>BOKA OSS</b>
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 top-4/5 flex justify-center">
            <div className="mb-4 flex flex-row justify-center gap-8 sm:gap-18">
              <img
                src="/images/triangelformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
              <img
                src="/images/kvadratformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
              <img
                src="/images/cirkelformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
              <img
                src="/images/triangelformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
              <img
                src="/images/kvadratformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
              <img
                src="/images/cirkelformad_svart.png"
                alt=""
                className="h-12 sm:h-12 sm:h-20"
              />
            </div>
          </div>
        </div>

        <h2 className="text-2xl text-white bg-black font-extrabold text-center montserrat italic p-2 w-full uppercase mb-2 mt-2">
          Aktuella spelningar
        </h2>
        {upcoming.length > 0 ? (
          <section className="grid gap-2 sm:grid-cols-2 mb-2">
            {upcoming.slice(0, 4).map((gig, i) => (
              <article
                key={gig.id}
                className="rise-in rounded-2xl p-3"
                style={{ animationDelay: `${i * 90 + 80}ms` }}
              >
                <h3 className="mb-1 text-base font-extrabold montserrat text-[var(--stagla-orange)] text-center">
                  {gig.venue} {gig.city}
                </h3>
                <p className="m-0 text-sm text-center montserrat text-black font-bold first-letter:uppercase">
                  {formatGigDate(gig.date)}
                  {formatGigTime(gig) && `, ${formatGigTime(gig)}`}
                </p>

                {gig.description && (
                  <p className="m-0 text-sm text-center montserrat text-black">
                    {gig.description}
                  </p>
                )}
              </article>
            ))}
          </section>
        ) : (
          <p className="rise-in p-3 mb-2 text-center montserrat text-black">
            Inga inbokade spelningar just nu.{" "}
            <Link
              to="/boka-oss"
              className="font-extrabold text-[var(--stagla-orange)]"
            >
              Boka oss!
            </Link>
          </p>
        )}
        <section className="rise-in flex flex-row items-center justify-center bg-white text-center px-2 py-2 sm:px-2 sm:py-2 text-[var(--stagla-orange)] montserrat">
          <Link
            to="/spelningar"
            className="flex flex-row items-center text-2xl font-extrabold italic gap-2 hover:text-[var(--stagla-brown-dark)] transition-colors duration-300"
          >
            <p>ALLA SPELNINGAR</p>

            <div className="arrow-orange float-left"></div>
          </Link>
        </section>
      </div>
    </div>
  );
}
