"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navigation } from "@/data/site";
import { Brand } from "./common";

const toggleTheme = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const [inExperience, setInExperience] = useState(false);
  const [inPricing, setInPricing] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (path !== "/") return;
    const section = document.getElementById("experience");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInExperience(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    if (path !== "/") return;
    const section = document.getElementById("pricing");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInPricing(entry.isIntersecting),
      { rootMargin: "-85px 0px -40px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [path]);
  useEffect(() => {
    if (open)
      document.querySelector<HTMLAnchorElement>("#navigation a")?.focus();
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header
      className="sticky top-0 z-40 bg-paper border-b"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap h-[70px] lg:h-[84px] flex items-center justify-between gap-2"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav
          id="navigation"
          aria-label="Main"
          className={
            (open ? "flex" : "hidden") +
            " absolute inset-x-0 top-full max-lg:max-h-[calc(100dvh-70px)] max-lg:overflow-y-auto flex-col bg-paper border-b px-[5%] py-5 shadow-lg lg:static lg:flex lg:flex-row lg:p-0 lg:shadow-none lg:border-0 lg:gap-4 xl:gap-[clamp(1.4rem,2.6vw,2.7rem)]"
          }
        >
          {navigation.map(([label, href]) => {
            const active =
              path === "/" && inPricing
                ? href === "/#pricing"
                : path === "/" && inExperience
                  ? href === "/#experience"
                  : path === href ||
                    (href === "/projects" && path.startsWith("/projects/"));
            return (
              <Link
                key={label}
                href={href}
                aria-current={
                  active ? (href.includes("#") ? "location" : "page") : undefined
                }
                className={
                  "relative py-3 text-[15px] tracking-tight font-medium hover:text-link " +
                  (active
                    ? "text-ink after:absolute after:left-0 after:bottom-1 after:w-5 after:h-[2px] after:bg-accent"
                    : "text-subtle")
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-1.5 hover:text-link"
          >
            <Moon size={20} className="night-icon" />
            <Sun size={20} className="day-icon" />
          </button>
          <Link
            href="/contact"
            className="btn whitespace-nowrap min-h-10 lg:min-h-11 px-4 lg:px-5 gap-2 text-sm max-[380px]:hidden max-[460px]:px-3 max-[460px]:text-[13px]"
          >
            Let’s Talk <ArrowUpRight size={17} />
          </Link>
          <button
            ref={toggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-1"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
export { Header };
