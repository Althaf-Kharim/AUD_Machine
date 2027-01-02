"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site } from "@/lib/site";

type NavEntry = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const topNav: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "All lab solutions", href: "/solutions" },
      { label: "Composite Skill Lab (CBSE)", href: "/solutions/composite-skill-lab" },
      { label: "Atal Tinkering Lab (ATL)", href: "/solutions/atal-tinkering-lab" },
      { label: "STEM & Robotics Lab", href: "/solutions/stem-robotics-lab" },
      { label: "Makerspace Lab", href: "/solutions/makerspace-lab" },
    ],
  },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Gallery", href: "/gallery" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Teacher training", href: "/teacher-training" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="ios-glass-nav sticky top-0 z-40 border-b border-navy/12">
      {/* Fluid AUD Machine scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-navy/5"
      >
        <div
          style={{ width: `${scrollPct}%` }}
          className="h-full bg-gradient-to-r from-navy via-steel to-lime transition-[width] duration-150 ease-out"
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => {
            setMobileOpen(false);
            setSolutionsOpen(false);
          }}
          className="shrink-0 transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98]"
        >
          <Logo layout="horizontal" className="h-9 w-auto sm:h-10" priority />
        </Link>

        {/* Desktop navigation: Home right beside About, plus distinct Shop Now pill */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {topNav.map((item) => {
            const active = isActive(item.href);
            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setSolutionsOpen(true)}
                  onMouseLeave={() => setSolutionsOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={solutionsOpen}
                    onClick={() => setSolutionsOpen((v) => !v)}
                    className={`ios-pill inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold ${
                      active
                        ? "bg-navy text-white shadow-sm"
                        : "text-navy hover:bg-haze"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-200 ${
                        solutionsOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M5 7.5l5 5 5-5" />
                    </svg>
                  </button>

                  {solutionsOpen && (
                    <div className="ios-glass-panel stage-fade-in absolute left-0 top-full w-64 rounded-2xl border-2 border-navy p-2 pt-2">
                      <ul className="space-y-1">
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={() => setSolutionsOpen(false)}
                                className={`block rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                                  subActive
                                    ? "bg-lime text-navy"
                                    : "text-navy hover:bg-haze"
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ios-pill rounded-full px-3 py-2 text-sm font-semibold ${
                  active
                    ? "bg-navy text-white shadow-sm"
                    : "text-navy hover:bg-haze"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions: Distinct Shop Now storefront button + Book a consultation */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/shop"
            aria-label="Shop Now — STEM & Robotics Hardware Store"
            className={`ios-shop-btn px-4 py-2 text-sm ${
              isActive("/shop") ? "ring-2 ring-navy ring-offset-2" : ""
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 4h2l2.2 9.2a1 1 0 0 0 1 .8h6.6a1 1 0 0 0 .97-.76L17 7H6" />
              <circle cx="8.5" cy="17" r="1.2" fill="currentColor" />
              <circle cx="14.5" cy="17" r="1.2" fill="currentColor" />
            </svg>
            <span>Shop Now</span>
          </Link>

          <Link href="/contact" className="btn btn-primary px-4 py-2 text-sm">
            Book a consultation
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/shop"
            onClick={() => setMobileOpen(false)}
            className="ios-shop-btn px-3 py-1.5 text-xs sm:text-sm lg:hidden"
          >
            <span>Shop Now</span>
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-navy bg-white text-navy hover:bg-haze"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Glossy Drawer */}
      {mobileOpen && (
        <div className="ios-glass-panel stage-fade-in border-t border-navy/15 px-4 pb-6 pt-4 xl:hidden">
          <ul className="space-y-1.5">
            {topNav.map((item) => {
              const active = isActive(item.href);
              if (item.children) {
                return (
                  <li key={item.label} className="rounded-xl border border-navy/12 bg-white/75 p-2">
                    <p className="px-2 py-1 font-heading text-xs font-bold uppercase tracking-wider text-steel">
                      {item.label}
                    </p>
                    <ul className="mt-1 space-y-1">
                      {item.children.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                              pathname === sub.href
                                ? "bg-navy text-white"
                                : "text-navy hover:bg-haze"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                      active ? "bg-navy text-white" : "text-navy hover:bg-haze"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="ios-shop-btn justify-center py-3 text-sm"
            >
              <span>Shop Now (Hardware Store)</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary py-3 text-sm"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
