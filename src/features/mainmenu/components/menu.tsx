import { Link } from "@tanstack/react-router";

type MenuProps = {
  open: boolean;
  onClose: () => void;
};
export default function Menu({ open, onClose }: MenuProps) {
  if (!open) return null;

  const links = [
    { to: "/", label: "Hem" },
    { to: "/boka-oss", label: "Boka oss" },
    { to: "/spelningar", label: "Spelningar" },
    { to: "/om-oss", label: "Om oss" },
  ];

  return (
    <div className="fixed inset-0 z-40 py-24 bg-white/90">
      <div className="rise-in z-50 w-full h-full flex flex-col items-center text-[var(--stagla-orange)] text-6xl font-extrabold montserrat gap-4">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className="hover:text-[var(--stagla-brown-dark)] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
