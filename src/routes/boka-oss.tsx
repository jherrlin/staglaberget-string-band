import { createFileRoute } from "@tanstack/react-router";
import { FACEBOOK_URL, INSTAGRAM_URL } from "#/lib/social";

export const Route = createFileRoute("/boka-oss")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-5xl font-extrabold text-white">
          Boka oss
        </h2>

        <section className="mt-4 text-lg text-white montserrat">
          Bokningsförfrågningar skickas till:
          <br />
          <b>staglabergetstringband@gmail.com</b>
          <br />
          <br />
          <p>
            Det går också bra att kontakta oss via Instagram eller Facebook:
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline"
          >
            Instagram: staglabergetstringband
          </a>
          <br />
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline"
          >
            Facebook: Staglaberget String Band
          </a>
        </section>
      </div>
    </div>
  );
}
