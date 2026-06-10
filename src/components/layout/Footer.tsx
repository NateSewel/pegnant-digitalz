import Link from "next/link";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function PIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="0" y="0" width="120" height="120" rx="28" fill="#006d77" />
      <rect x="12" y="12" width="96" height="96" rx="20" fill="#004f57" />
      <rect x="34" y="30" width="14" height="62" rx="4" fill="#e07a5f" />
      <rect x="34" y="30" width="42" height="14" rx="4" fill="#e0f4f5" />
      <rect x="34" y="57" width="38" height="12" rx="4" fill="#e0f4f5" />
      <rect x="76" y="30" width="12" height="41" rx="4" fill="#e0f4f5" />
      <circle cx="82" cy="73" r="6" fill="#f2c57c" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2 mb-2">
            <PIcon />
            <div className="leading-tight">
              <p className="text-[13px] font-black text-foreground">Pegnant</p>
              <p
                className="text-[11px] font-semibold tracking-widest"
                style={{ color: "#e07a5f" }}
              >
                Digitalz
              </p>
            </div>
          </Link>
          <p className="text-xs text-muted-foreground">
            Creative Digital Solutions · Lagos, Nigeria
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Pegnant Digitalz
        </p>
      </div>
    </footer>
  );
}
