import Link from "next/link";

const LINKS = [
  { href: "/timeline", label: "Timeline" },
  { href: "/gallery", label: "Gallery" },
  { href: "/notes", label: "Notes" },
  { href: "/finale", label: "..." },
];

export default function SiteNav() {
  return (
    <nav
      className="sticky top-0 z-40 flex items-center justify-center gap-8 border-b px-6 py-4 backdrop-blur-md"
      style={{ borderColor: "var(--line)", background: "rgba(21,15,27,0.7)" }}
    >
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-xs tracking-[0.15em] uppercase transition-opacity hover:opacity-100"
          style={{ color: "var(--ink-muted)", opacity: 0.75 }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
