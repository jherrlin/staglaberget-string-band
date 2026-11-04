import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--stagla-orange)] text-center text-md font-extrabold cera py-1 uppercase">
      <h1 className="inline-block rise-in montserrat italic text-white [text-shadow:2px_2px_4px_rgba(189,80,32,1)]">
        Bluegrass och oldtime från Småland
      </h1>
    </header>
  );
}
