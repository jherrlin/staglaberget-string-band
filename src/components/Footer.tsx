export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--stagla-brown-dark)] text-white">
      <div className="mt-4 flex flex-col items-center justify-center gap-2">
        <a
          href="https://www.instagram.com/staglabergetstringband/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/images/instagram_white.png"
            alt="Följ oss på instagram"
            className="h-10"
          />
        </a>

        <p className="m-0 text-sm montserrat text-white text-center">
          &copy; {year} Staglaberget String Band. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
