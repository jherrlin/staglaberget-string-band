type Props = {
  open: boolean;
  onClick: () => void;
};
export default function MenuButton({ open, onClick }: Props) {
  return (
    <div className="fixed top-0 right-0 z-50">
      <div className="flex flex-row justify-end mt-5 top-20 right-0 px-5 py-4">
        <button
          type="button"
          onClick={onClick}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-12 w-12 flex-col items-end justify-center gap-1 cursor-pointer"
        >
          <span
            className={`h-0.5 w-10 rounded transition-all duration-300 ease-in-out ${
              open
                ? "translate-y-1.5 rotate-45 bg-[var(--stagla-brown-dark)]"
                : "bg-white"
            }`}
          />

          <span
            className={`h-0.5 w-10 rounded transition-all duration-300 ease-in-out ${
              open
                ? "opacity-0 bg-[var(--stagla-brown-dark)]"
                : "opacity-0 bg-white"
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded transition-all duration-300 ease-in-out ${
              open
                ? "-translate-y-1.5 -rotate-45 w-10 bg-[var(--stagla-brown-dark)]"
                : "bg-white"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
