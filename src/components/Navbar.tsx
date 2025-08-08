"use client";
import Link from "next/link";
import { useState } from "react";
import { clsx } from "clsx";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#lab", label: "Lab" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10">
      <nav className="container flex items-center justify-between py-4">
        <Link href="#" className="text-xl font-semibold tracking-tight">
          INVESTIC
        </Link>
        <button
          className="md:hidden btn px-3 py-2 rounded-xl"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <ul className={clsx("md:flex gap-6 items-center hidden")}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm hover:text-white text-slate-300">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn">Get in touch</a>
          </li>
        </ul>
      </nav>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/40">
          <ul className="container py-3 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block py-2 text-slate-200" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
