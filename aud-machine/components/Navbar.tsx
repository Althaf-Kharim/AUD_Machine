"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { site } from "@/lib/site";

const labModels = [
  { label: "All Lab Solutions", desc: "Compare every setup side by side", href: "/solutions" },
  { label: "Composite Skill Lab", desc: "CBSE Skill-13/2026 multi-sector lab", href: "/solutions/composite-skill-lab" },
  { label: "Atal Tinkering Lab", desc: "Design thinking & prototyping", href: "/solutions/atal-tinkering-lab" },
  { label: "STEM & Robotics Lab", desc: "Sensors, control & IoT builds", href: "/solutions/stem-robotics-lab" },
  { label: "Makerspace Lab", desc: "3D printing, CAD & fabrication", href: "/solutions/makerspace-lab" },
];

const deliveryPages = [
  { label: "How We Work", desc: "Planning to year-round support", href: "/how-we-work" },
  { label: "Teacher Training", desc: "Practical educator preparation", href: "/teacher-training" },
  { label: "Student Build Tracks", desc: "Robotics, drones, IoT & AI", href: "/projects" },
];

const centerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions", hasMenu: true },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

function NavbarInner() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const dockRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [activePill, setActivePill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [hoverPill, setHoverPill] = useState<{ left: number; width: number; show: boolean }>({
    left: 0,
    width: 0,
    show: false,
  });

  const isActive = useCallback(
    (href: string, hasMenu?: boolean) => {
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
    },
    [pathname],
  );

  const activeIdx = centerLinks.findIndex((item) => isActive(item.href, item.hasMenu));

  const measureActive = useCallback(() => {
    const dock = dockRef.current;
    const target = activeIdx >= 0 ? itemRefs.current[activeIdx] : null;
    if (!dock || !target) {
      setActivePill((p) => (p.ready ? { ...p, ready: false } : p));
      return;
    }
    const dockRect = dock.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    setActivePill({
      left: targetRect.left - dockRect.left,
      width: targetRect.width,
      ready: true,
    });
  }, [activeIdx]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(measureActive);
    window.addEventListener("resize", measureActive);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measureActive);
    };
  }, [measureActive]);

  const handleLinkEnter = (idx: number) => {
    if (idx === activeIdx) {
      setHoverPill((p) => (p.show ? { ...p, show: false } : p));
      return;
    }
    const dock = dockRef.current;
    const target = itemRefs.current[idx];
    if (!dock || !target) return;
    const dockRect = dock.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    setHoverPill({
      left: targetRect.left - dockRect.left,
      width: targetRect.width,
      show: true,
    });
  };

  const handleDockLeave = () => {
    setHoverPill((p) => (p.show ? { ...p, show: false } : p));
  };

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max <= 0 ? 0 : Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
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

  return (
    <header className="ios-glass-nav sticky top-0 z-40">
      {/* Subtle 2px scroll progress rail (Navy -> Steel -> Lime) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          style={{ width: `${scrollPct}%` }}
          className="h-full bg-gradient-to-r from-navy/60 via-steel/80 to-lime transition-[width] duration-150 ease-out"
        />
      </div>

      <div className="aud-shell flex h-[68px] items-center justify-between gap-4">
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
          <Logo layout="horizontal" className="h-7 w-auto sm:h-8" priority />
        </Link>

        {/* Center: Floating vintage-glass pill dock with gliding indicator */}
        <nav
          ref={dockRef}
          aria-label="Main navigation"
          onMouseLeave={handleDockLeave}
          className="nav-dock hidden items-center gap-0.5 rounded-full p-1 lg:flex"
        >
          {/* Gliding hover ghost pill */}
          <span
            aria-hidden="true"
            style={{
              width: `${hoverPill.width}px`,
              transform: `translateX(${hoverPill.left}px)`,
              opacity: hoverPill.show ? 1 : 0,
            }}
            className="nav-glide-pill nav-glide-pill-hover"
          />

          {/* Gliding active smoked-navy glass pill */}
          <span
            aria-hidden="true"
            style={{
              width: `${activePill.width}px`,
              transform: `translateX(${activePill.left}px)`,
              opacity: activePill.ready ? 1 : 0,
            }}
            className="nav-glide-pill"
          />

          {centerLinks.map((item, idx) => {
            const active = idx === activeIdx;

            if (item.hasMenu) {
              return (
                <div
                  key={item.label}
                  className="relative z-10"
                  onMouseEnter={() => {
                    handleLinkEnter(idx);
                    setSolutionsOpen(true);
                  }}
                  onMouseLeave={() => setSolutionsOpen(false)}
                >
                  <button
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-expanded={solutionsOpen}
                    onClick={() => setSolutionsOpen((v) => !v)}
                    className={`ios-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium xl:px-3.5 xl:text-[13.5px] ${
                      active ? "text-cream" : "text-navy/85 hover:text-navy"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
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
                    <div className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3">
                      <div className="ios-glass-panel stage-fade-in grid grid-cols-12 gap-5 rounded-2xl p-5">
                        <div className="col-span-7">
                          <p className="px-3 pb-2 font-heading text-[10.5px] font-bold uppercase tracking-widest text-steel">
                            Lab Models
                          </p>
                          <ul className="space-y-0.5">
                            {labModels.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setSolutionsOpen(false)}
                                  className={`block rounded-xl px-3 py-2 transition ${
                                    pathname === sub.href ? "bg-haze/90" : "hover:bg-ivory-deep/65"
                                  }`}
                                >
                                  <span className="block text-[13px] font-semibold text-navy">
                                    {sub.label}
                                  </span>
                                  <span className="block text-[11.5px] text-ink/70">
                                    {sub.desc}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-5 border-l border-navy/10 pl-4">
                          <p className="px-3 pb-2 font-heading text-[10.5px] font-bold uppercase tracking-widest text-steel">
                            How We Deliver
                          </p>
                          <ul className="space-y-0.5">
                            {deliveryPages.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setSolutionsOpen(false)}
                                  className={`block rounded-xl px-3 py-2 transition ${
                                    pathname === sub.href ? "bg-haze/90" : "hover:bg-ivory-deep/65"
                                  }`}
                                >
                                  <span className="block text-[13px] font-semibold text-navy">
                                    {sub.label}
                                  </span>
                                  <span className="block text-[11.5px] text-ink/70">
                                    {sub.desc}
                                  </span>
                                </Link>
                              </li>
                            ))}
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
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                href={item.href}
                onMouseEnter={() => handleLinkEnter(idx)}
                className={`ios-pill relative z-10 rounded-full px-3 py-1.5 text-[13px] font-medium xl:px-3.5 xl:text-[13.5px] ${
                  active ? "text-cream" : "text-navy/85 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Vintage glossy translucent actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Link
            href="/shop"
            aria-label="Shop Now — STEM & Robotics Hardware Store"
            className={`ios-shop-btn px-3.5 py-2 text-[12.5px] xl:px-4 xl:text-[13px] ${
              isActive("/shop") ? "border-navy/35 bg-lime/35" : ""
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              width="14"
              height="14"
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
            className="btn btn-primary px-4 py-2 text-[12.5px] xl:px-4.5 xl:text-[13px]"
          >
            <span>Book Consultation</span>
          </Link>
        </div>

        {/* Mobile controls (below 1024px) */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            href="/shop"
            onClick={() => setMobileOpen(false)}
            className="ios-shop-btn px-3 py-1.5 text-xs"
          >
            <span>Shop Now</span>
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="glass-icon-btn h-9 w-9"
          >
            {mobileOpen ? (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="ios-glass-panel stage-fade-in border-t border-navy/10 px-4 pb-6 pt-4 lg:hidden">
          <div className="mx-auto max-w-2xl space-y-4">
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
                        className={`block rounded-xl px-4 py-2 text-sm font-semibold ${
                          active ? "bg-navy/90 text-cream" : "text-navy hover:bg-haze/70"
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
                <p className="px-2 pb-1.5 font-heading text-[10.5px] font-bold uppercase tracking-widest text-steel">
                  Lab Models
                </p>
                <ul className="space-y-1">
                  {labModels.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3 py-1.5 text-sm font-medium ${
                          pathname === sub.href
                            ? "bg-haze font-semibold text-navy"
                            : "text-navy/85 hover:bg-white/70"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="px-2 pb-1.5 font-heading text-[10.5px] font-bold uppercase tracking-widest text-steel">
                  How We Deliver
                </p>
                <ul className="space-y-1">
                  {deliveryPages.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-3 py-1.5 text-sm font-medium ${
                          pathname === sub.href
                            ? "bg-haze font-semibold text-navy"
                            : "text-navy/85 hover:bg-white/70"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="ios-shop-btn py-2.5 text-sm"
              >
                <span>Shop Now</span>
              </Link>
              <Link
                href="/shop/account"
                onClick={() => setMobileOpen(false)}
                className="btn btn-outline py-2.5 text-sm"
              >
                <span>Account</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary py-2.5 text-sm"
              >
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<header className="ios-glass-nav sticky top-0 z-40 h-[68px]" />}>
      <NavbarInner />
    </Suspense>
  );
}