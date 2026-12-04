"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { nav, cta } from "@/lib/site";

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={open ? "rotate-180" : ""}
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [openGroup, setOpenGroup] = useState<string | null>(null); // mobile sub-menu

  const closeAll = () => {
    setMenuOpen(false);
    setOpenGroup(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-navy bg-cream/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20"
      >
        <Link href="/" aria-label="AUD Machine home" onClick={closeAll}>
          <Logo priority className="h-8 w-auto sm:h-10" />
        </Link>

        {/* ---------- Desktop menu ---------- */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.label} className="group relative">
              <Link
                href={item.href}
                className="flex items-center gap-1 rounded-lg px-3 py-2 font-medium hover:bg-navy/5"
              >
                {item.label}
                {item.children && <Chevron />}
              </Link>

              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-xl border-2 border-navy bg-cream p-2 shadow-[4px_4px_0_0_var(--color-navy)]">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-lg px-3 py-2 hover:bg-mist/40"
                        >
                          <span className="block font-semibold">{child.label}</span>
                          <span className="block text-sm text-navy/70">
                            {child.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <Link href={cta.href} className="btn btn-primary hidden lg:inline-flex">
          {cta.label}
        </Link>

        {/* ---------- Mobile menu button ---------- */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="rounded-lg border-2 border-navy p-2 lg:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* ---------- Mobile menu panel ---------- */}
      {menuOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t-2 border-navy bg-cream px-4 pb-6 pt-2 lg:hidden">
          <ul>
            {nav.map((item) => (
              <li key={item.label} className="border-b border-navy/10">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={openGroup === item.label}
                      onClick={() =>
                        setOpenGroup(openGroup === item.label ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-3 text-left text-lg font-medium"
                    >
                      {item.label}
                      <Chevron open={openGroup === item.label} />
                    </button>
                    {openGroup === item.label && (
                      <ul className="pb-3 pl-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeAll}
                              className="block py-2"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    className="block py-3 text-lg font-medium"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            onClick={closeAll}
            className="btn btn-primary mt-5 w-full"
          >
            {cta.label}
          </Link>
        </div>
      )}
    </header>
  );
}
