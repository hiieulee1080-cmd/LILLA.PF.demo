"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { copy, type Locale } from "@/lib/content";

type CopyValue = typeof copy.vi;
type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: <K extends keyof CopyValue>(key: K) => CopyValue[K];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<Locale>("vi");
  useEffect(() => {
    const saved = window.localStorage.getItem("lumea-locale");
    if (saved === "vi" || saved === "en" || saved === "ko") setLocaleState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll<HTMLElement>(
      "main > section:not(.hero-section):not(.page-hero), main > .notice-wrap, main .fragrance-card, main .research-form"
    );
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    targets.forEach((target) => {
      target.classList.add("scroll-reveal");
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [pathname]);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("lumea-locale", next);
  };
  const value = useMemo<LocaleContextValue>(() => {
    const translate = <K extends keyof CopyValue>(key: K): CopyValue[K] => copy[locale][key] as CopyValue[K];
    return { locale, setLocale, t: translate };
  }, [locale]);
  return <LocaleContext.Provider value={value}>
    <div className="seasonal-atmosphere" aria-hidden="true">
      <span /><span /><span /><span /><span /><span /><span /><span />
    </div>
    {children}
  </LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within SiteProvider");
  return context;
}
