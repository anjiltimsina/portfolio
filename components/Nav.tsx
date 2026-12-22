"use client";

import { useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-paper"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-xl font-semibold tracking-tight">
          Anjil Timsina
        </a>

        <ul className="hidden gap-8 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-muted underline-offset-8 hover:text-ink hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 px-3 py-2 font-medium sm:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper px-5 pb-4 sm:hidden"
      >
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-2xl font-medium"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
