import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/om-oss")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-5xl font-extrabold text-white">
          Om oss
        </h2>

        <section className="mt-4 text-lg text-white montserrat">
          <p>
            Vi är ett energifyllt bluegrassband som spelar traditionella
            fiddletunes och oldtime blandat med klassisk svängig bluegrass. Med
            en passion för skickligt fingerspel, tätt sammansatta stämmor och en
            genuin kärlek till genrens rötter skapar vi en dynamisk och levande
            ljudbild.
          </p>
          <br />
          <p>
            Vi bildades 2023 och har sedan dess spelat flitigt. Vår repertoar
            spänner över klassiska bluegrasslåtar, fiddletunes och oväntade
            tolkningar av välkända melodier – alltid med en personlig touch.
          </p>
          <br />
          <p>
            Oavsett om det är snabba banjoriff eller svängiga mandolinsolon
            levererar Staglaberget String Band en äkta och kraftfull
            bluegrassupplevelse som talar till både hjärtat och fötterna.
          </p>
        </section>
        <img
          src="/images/gruppfoto.png"
          alt="Staglaberget string band gruppfoto"
          className="mt-8"
        />
      </div>
    </div>
  );
}
