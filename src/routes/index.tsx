import { createFileRoute, Link } from "@tanstack/react-router";
import gigs from "../features/gigs/data/gigs.json";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="flex flex-col items-center">
      <div className="gradient w-full">
        <section className="relative overflow-hidden mt-4 mb-4">
          <img
            src="/images/logotyp_staglaberget_vit_medium.png"
            alt="Staglaberget string band logo"
            className="mx-auto max-h-60 sm:max-h-100"
          />

          <a
            href="https://www.instagram.com/staglabergetstringband/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="ml-4 circle w-14 h-14 sm:h-18 sm:w-18 bg-black absolute inset-0 flex items-center justify-center hover:bg-[var(--stagla-orange)] transition-colors duration-300 ">
              <img
                src="/images/instagram_white.png"
                alt="Följ Staglaberget Stringband på Instagram"
                className="h-8 sm:h-10"
              />
            </div>
          </a>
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
        <section className="grid gap-2 sm:grid-cols-2 mb-2">
          {gigs
            .toReversed()
            .slice(0, 4)
            .map((gig, i) => (
              // your JSX
              <article
                key={i}
                className="rise-in rounded-2xl p-3"
                style={{ animationDelay: `${i * 90 + 80}ms` }}
              >
                <h3 className="mb-1 text-base font-extrabold montserrat text-[var(--stagla-orange)] text-center">
                  {gig.venue} {gig.city} - {gig.date}
                </h3>

                {gig.description && (
                  <p className="m-0 text-sm text-center montserrat text-black">
                    {gig.description}
                  </p>
                )}
              </article>
            ))}
        </section>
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
