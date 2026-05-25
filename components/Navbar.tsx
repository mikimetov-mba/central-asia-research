"use client";

const links = [
  { label: "Method", href: "#method" },
  { label: "Strategy", href: "#strategy" },
  { label: "Data", href: "#data" },
  { label: "Event Study", href: "#event-study" },
  { label: "Results", href: "#results" },
  { label: "Robustness", href: "#robustness" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="text-xs font-medium tracking-wide text-[#888780] transition-colors hover:text-white sm:text-sm"
        >
          Applied Causal Inference — Final Paper
        </a>
        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#888780] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
