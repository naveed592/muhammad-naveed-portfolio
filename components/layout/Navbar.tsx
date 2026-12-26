
"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Download,
  ChevronDown,
} from "lucide-react";

const links = [
  { name: "Results", href: "#case-study" },
  { name: "Projects", href: "#latest-projects" },
  { name: "Expertise", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
];

const moreLinks = [
  {
    name: "Services, Process & Tools",
    href: "#additional-expertise",
  },
  {
    name: "Industries",
    href: "#industry-experience",
  },
  {
    name: "Testimonials",
    href: "#testimonials",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

const allLinks = [...links, ...moreLinks];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = allLinks
        .map((link) => ({
          href: link.href,
          element: document.getElementById(
            link.href.slice(1)
          ),
        }))
        .filter((section) => section.element);

      let current = "";

      sections.forEach((section) => {
        const rect =
          section.element!.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom > 150) {
          current = section.href;
        }
      });

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">

      <div
        className={`relative mx-auto w-[94%] max-w-[1440px] rounded-2xl border backdrop-blur-2xl transition-all duration-500 ${
          scrolled
            ? "mt-3 border-blue-500/20 bg-[#080b12]/95 shadow-[0_12px_50px_rgba(0,0,0,0.45)]"
            : "mt-5 border-white/10 bg-[#080b12]/75 shadow-lg"
        }`}
      >

        {/* PREMIUM TOP ACCENT */}

        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />

        <div
          className={`flex items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6 xl:px-8 ${
            scrolled ? "h-[68px]" : "h-[78px]"
          }`}
        >

          {/* PERSONAL BRAND */}

          <a
            href="#"
            onClick={closeMenus}
            aria-label="Muhammad Naveed — Home"
            className="group flex shrink-0 items-center gap-3"
          >

            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 text-base font-bold text-white shadow-[0_0_25px_rgba(59,130,246,0.25)] transition-all duration-300 group-hover:scale-105">

              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

              <span className="relative tracking-tight">
                MN
              </span>

            </div>

            <div>

              <p className="text-sm font-bold tracking-tight text-white sm:text-base">
                Muhammad Naveed
              </p>

              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-blue-400 sm:text-xs">
                SEO Specialist
              </p>

            </div>

          </a>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex"
          >

            {links.map((item) => (

              <a
                key={item.name}
                href={item.href}
                onClick={closeMenus}
                aria-current={
                  active === item.href
                    ? "location"
                    : undefined
                }
                className={`relative rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active === item.href
                    ? "bg-blue-500/10 text-blue-400"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >

                {item.name}

                {active === item.href && (
                  <span className="absolute inset-x-3 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                )}

              </a>

            ))}

            {/* MORE DROPDOWN */}

            <div
              className="relative"
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget
                  )
                ) {
                  setMoreOpen(false);
                }
              }}
            >

              <button
                type="button"
                aria-expanded={moreOpen}
                aria-controls="more-navigation"
                onClick={() => setMoreOpen(!moreOpen)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white ${
                  moreOpen ||
                  moreLinks.some(
                    (item) => item.href === active
                  )
                    ? "text-blue-400"
                    : "text-gray-400"
                }`}
              >

                More

                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />

              </button>

              {moreOpen && (

                <div
                  id="more-navigation"
                  className="absolute right-0 top-full mt-4 w-60 rounded-2xl border border-white/10 bg-[#0c1019] p-2 shadow-2xl"
                >

                  {moreLinks.map((item) => (

                    <a
                      key={item.name}
                      href={item.href}
                      onClick={closeMenus}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-400"
                    >

                      {item.name}

                      <ArrowUpRight size={14} />

                    </a>

                  ))}

                </div>

              )}

            </div>

          </nav>

          {/* DESKTOP ACTIONS */}

          <div className="hidden shrink-0 items-center gap-3 xl:flex">

            <a
              href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-gray-300 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
            >

              <Download size={15} />

              Resume

            </a>

            <a
              href="#contact"
              onClick={closeMenus}
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_20px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)]"
            >

              Hire Me

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </a>

          </div>

          {/* MOBILE AND TABLET ACTIONS */}

          <div className="flex items-center gap-2 xl:hidden">

            <a
              href="#contact"
              onClick={closeMenus}
              className="hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white sm:inline-flex"
            >
              Hire Me
            </a>

            <button
              type="button"
              aria-label={
                mobileOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-blue-500/40 hover:bg-blue-500/10"
            >

              {mobileOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}

            </button>

          </div>

        </div>

        {/* MOBILE MENU */}

        {mobileOpen && (

          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-120px)] overflow-y-auto border-t border-white/10 p-4 xl:hidden"
          >

            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-gray-500">
              EXPLORE PORTFOLIO
            </p>

            <div className="space-y-1">

              {allLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  onClick={closeMenus}
                  aria-current={
                    active === item.href
                      ? "location"
                      : undefined
                  }
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    active === item.href
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >

                  {item.name}

                  <ArrowUpRight
                    size={15}
                    className="opacity-50"
                  />

                </a>

              ))}

            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">

              <a
                href="/resume/Muhammad-Naveed-SEO-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-semibold text-white"
              >

                <Download size={16} />

                Resume

              </a>

              <a
                href="#contact"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-3 text-sm font-semibold text-white"
              >

                Hire Me

                <ArrowUpRight size={16} />

              </a>

            </div>

          </nav>

        )}

      </div>

    </header>
  );
}
