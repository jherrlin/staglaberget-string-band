import { createFileRoute } from "@tanstack/react-router";
import gigs from "../features/gigs/data/gigs.json";

export const Route = createFileRoute("/spelningar")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-5xl font-extrabold text-white">
          Spelschema
        </h2>

        <section className="grid gap-2 mt-4 text-lg text-white montserrat">
          {gigs.toReversed().map((gig, i) => (
            <article
              key={i}
              className="rise-in rounded-2xl mb-3 mt-3"
              style={{ animationDelay: `${i * 90 + 80}ms` }}
            >
              <h3 className="mb-1 text-base font-extrabold montserrat text-white text-xl">
                {gig.venue} {gig.city}
              </h3>
              <p className="m-0 text-sm montserrat text-white font-extrabold">
                {gig.date}
              </p>
              {gig.description && <p>{gig.description}</p>}
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
