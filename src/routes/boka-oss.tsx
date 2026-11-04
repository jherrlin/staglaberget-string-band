import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/boka-oss")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-6xl font-extrabold text-white">
          Boka oss
        </h2>

        <section className="mt-4 text-lg text-white montserrat">
          Bokningsförfrågningar skickas til:
          <br />
          <b>staglabergetstringband@gmail.com</b>
          <br />
          <br />
          <p> Det går också bra att kontakta oss via Instagram: </p>
          <a
            href="https://www.instagram.com/staglabergetstringband/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline"
          >
            staglabergetstringband
          </a>
        </section>
      </div>
    </div>
  );
}
