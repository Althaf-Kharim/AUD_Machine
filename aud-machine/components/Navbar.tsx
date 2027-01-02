"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site } from "@/lib/site";

const labModels = [
  {
    label: "All Lab Solutions",
    desc: "Compare every school setup side by side",
    href: "/solutions",
  },
  {
    label: "Composite Skill Lab",
    desc: "CBSE Skill-13/2026 multi-sector lab",
    href: "/solutions/composite-skill-lab",
  },
  {
    label: "Atal Tinkering Lab",
    desc: "Design thinking, electronics & prototyping",
    href: "/solutions/atal-tinkering-lab",
  },
  {
    label: "STEM & Robotics Lab",
    desc: "Sensors, control systems & IoT builds",
    href: "/solutions/stem-robotics-lab",
  },
  {
    label: "Makerspace Lab",
    desc: "3D printing, CAD & open fabrication",
    href: "/solutions/makerspace-lab",
  },
];

const deliveryPages = [
  {
    label: "How We Work",
    desc: "From room planning to year-round support",
    href: "/how-we-work",
  },
  {
    label: "Teacher Training",
    desc: "Practical prep for school educators",
    href: "/teacher-training",
  },
  {
    label: "Student Build Tracks",
    desc: "Robotics, drones, IoT & AI domains",
    href: "/projects",
  },
];

const centerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions", hasMenu: true },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Gallery", href: "/gallery" },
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string, hasMenu?: boolean) => {
    if (href === "/") return pathname === "/";
    if (hasMenu) {
      return (
        pathname === "/solutions" ||
        pathname.startsWith("/solutions/") ||
        pathname === "/how-we-work" ||
        pathname === "/teacher-training" ||
        pathname === "/projects"
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="ios-glass-nav sticky top-0 z-40">
      {/* Subtle 2px scroll progress indicator (steel -> muted lime) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          style={{ width: `${scrollPct}%` }}
          className="h-full bg-gradient-to-r from-navy/60 via-steel/80 to-lime transition-[width] duration-150 ease-out"
        />
      </div>

      <div className="aud-shell flex h-[76px] items-center justify-between gap-6">
        {/* Left: Brand logo */}
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => {
            setMobileOpen(false);
            setSolutionsOpen(false);
          }}
          className="shrink-0 whitespace-nowrap transition-opacity duration-200 hover:opacity-85"
        >
          <Logo layout="horizontal" className="h-8 w-auto sm:h-9" priority />
        </Link>

        {/* Center: Floating frosted pill capsule with 6 single-word, never-wrapping links */}
        <nav
          aria-label="Main navigation"
          className="nav-dock hidden items-center gap-1 rounded-full p-1 xl:flex"
        >
          {centerLinks.map((item) => {
            const active = isActive(item.href, item.hasMenu);

            if (item.hasMenu) {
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
                    className={`ios-pill inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-medium ${
                      active
                        ? "bg-navy text-white"
                        : "text-navy/85 hover:bg-white hover:text-navy"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-200 ${
                        solutionsOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path d="M5 7.5l5 5 5-5" />
                    </svg>
                  </button>

                  {solutionsOpen && (
                    <div className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-3">
                      <div className="ios-glass-panel stage-fade-in grid grid-cols-12 gap-5 rounded-2xl p-5">
                        <div className="col-span-7">
                          <p className="px-3 pb-2 font-heading text-[11px] font-bold uppercase tracking-widest text-steel">
                            Lab Models
                          </p>
                          <ul className="space-y-0.5">
                            {labModels.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setSolutionsOpen(false)}
                                    className={`block rounded-xl px-3 py-2 transition ${
                                      subActive
                                        ? "bg-haze text-navy"
                                        : "hover:bg-ivory"
                                    }`}
                                  >
                                    <span className="block text-sm font-semibold text-navy">
                                      {sub.label}
                                    </span>
                                    <span className="block text-xs text-ink/70">
                                      {sub.desc}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="col-span-5 border-l border-navy/10 pl-4">
                          <p className="px-3 pb-2 font-heading text-[11px] font-bold uppercase tracking-widest text-steel">
                            How We Deliver
                          </p>
                          <ul className="space-y-0.5">
                            {deliveryPages.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setSolutionsOpen(false)}
                                    className={`block rounded-xl px-3 py-2 transition ${
                                      subActive
                                        ? "bg-haze text-navy"
                                        : "hover:bg-ivory"
                                    }`}
                                  >
                                    <span className="block text-sm font-semibold text-navy">
                                      {sub.label}
                                    </span>
                                    <span className="block text-xs text-ink/70">
                                      {sub.desc}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ios-pill rounded-full px-4 py-2 text-[14px] font-medium ${
                  active
                    ? "bg-navy text-white"
                    : "text-navy/85 hover:bg-white hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Generously spaced, single-line muted actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            href="/shop"
            aria-label="Shop Now — STEM & Robotics Hardware Store"
            className={`ios-shop-btn px-4 py-2.5 text-[13.5px] ${
              isActive("/shop") ? "bg-lime/35 border-navy/35" : ""
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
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

          <Link
            href="/contact"
            className="btn btn-primary rounded-full px-5 py-2.5 text-[13.5px]"
          >
            Book Consultation
          </Link>
        </div>

        {/* Tablet / Mobile controls */}
        <div className="flex shrink-0 items-center gap-2.5 xl:hidden">
          <Link
            href="/shop"
            onClick={() => setMobileOpen(false)}
            className="ios-shop-btn px-3.5 py-2 text-xs sm:text-[13px]"
          >
            <span>Shop Now</span>
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 bg-white text-navy hover:bg-haze"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile frosted drawer */}
      {mobileOpen && (
        <div className="ios-glass-panel stage-fade-in border-t border-navy/10 px-5 pb-6 pt-4 xl:hidden">
          <div className="mx-auto max-w-3xl space-y-4">
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {centerLinks
                .filter((i) => !i.hasMenu)
                .map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                          active ? "bg-navy text-white" : "text-navy hover:bg-haze"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
            </ul>

            <div className="grid gap-4 rounded-2xl border border-navy/10 bg-ivory p-4 sm:grid-cols-2">
              <div>
                <p className="px-2 pb-1.5 font-heading text-[11px] font-bold uppercase tracking-widest text-steel">
                  Lab Models
                </p>
                <ul className="space-y-1">
                  {labModels.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3 py-1.5 text-sm font-medium ${
                          pathname === sub.href ? "bg-haze font-semibold text-navy" : "text-navy/85 hover:bg-white"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="px-2 pb-1.5 font-heading text-[11px] font-bold uppercase tracking-widest text-steel">
                  How We Deliver
                </p>
                <ul className="space-y-1">
                  {deliveryPages.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3 py-1.5 text-sm font-medium ${
                          pathname === sub.href ? "bg-haze font-semibold text-navy" : "text-navy/85 hover:bg-white"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="ios-shop-btn py-3 text-sm"
              >
                <span>Shop Now (Hardware Store)</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary rounded-full py-3 text-sm"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
