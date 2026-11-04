import { Link } from "@tanstack/react-router";

export function PageNotFound() {
  return (
    <div className="flex-1 flex flex-col items-center py-16 px-8 gradient">
      <div className="rise-in w-full max-w-4xl">
        <h2 className="montsserat text-6xl font-extrabold text-white">
          404 - Sidan kunde inte hittas
        </h2>
        <section className="grid gap-2 mt-4 text-lg text-white montserrat">
          <Link to="/">Till startsidan</Link>
        </section>
      </div>
    </div>
  );
}
