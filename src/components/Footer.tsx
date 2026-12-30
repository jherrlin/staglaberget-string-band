import { FACEBOOK_URL, INSTAGRAM_URL } from "#/lib/social";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--stagla-brown-dark)] text-white">
      <div className="mt-4 flex flex-col items-center justify-center gap-2">
        <div className="flex flex-row items-center gap-6">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <img
              src="/images/instagram_white.png"
              alt="Följ oss på Instagram"
              className="h-10"
            />
          </a>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            <img
              src="/images/facebook_white.svg"
              alt="Följ oss på Facebook"
              className="h-9"
            />
          </a>
        </div>

        <p className="m-0 text-sm montserrat text-white text-center">
          &copy; {year} Staglaberget String Band. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
