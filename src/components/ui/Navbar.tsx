"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useScrollY } from "@/lib/hooks";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

const SECTION_IDS = ["about", "portfolio", "services", "process"];

export default function Navbar() {
  const scrollY = useScrollY();
  const isScrolled = scrollY >= 80;
  const shouldReduceMotion = useReducedMotion();
  const { lang, setLang } = useLanguage();
  const t = translations;

  const NAV_ITEMS = [
    { label: t.nav.about[lang], href: "#about" },
    { label: t.nav.portfolio[lang], href: "#portfolio" },
    { label: t.nav.services[lang], href: "#services" },
    { label: t.nav.process[lang], href: "#process" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Active section detection via Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Focus management for mobile drawer
  useEffect(() => {
    if (isMenuOpen) {
      firstMenuItemRef.current?.focus();
    }
  }, [isMenuOpen]);

  // Close drawer on click outside
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
    hamburgerRef.current?.focus();
  }

  const textColor = isScrolled ? "text-heading" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-primary/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="section-container relative flex items-center h-20"
      >
        {/* Logo */}
        <a
          href="#"
          className={`flex-shrink-0 flex items-baseline gap-2 ${textColor} transition-colors duration-300`}
        >
          <span className="font-newsreader italic text-2xl">Nusa Tera</span>
          <span className="font-grotesk text-xs tracking-widest uppercase">
            Studio
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={
                  activeSection === item.href.slice(1) ? "page" : undefined
                }
                className={`relative font-jakarta text-sm font-medium transition-colors duration-300 ${textColor} hover:text-primary-light pb-1 ${
                  activeSection === item.href.slice(1)
                    ? "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-current"
                    : ""
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Language toggle + Desktop CTA */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={`font-grotesk text-xs tracking-widest px-2 py-1 rounded-sm transition-all duration-200 ${
                lang === "id"
                  ? isScrolled
                    ? "text-primary font-bold"
                    : "text-white font-bold"
                  : isScrolled
                  ? "text-body/50 hover:text-body"
                  : "text-white/50 hover:text-white"
              }`}
            >
              ID
            </button>
            <span className={`text-xs ${isScrolled ? "text-body/30" : "text-white/30"}`} aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`font-grotesk text-xs tracking-widest px-2 py-1 rounded-sm transition-all duration-200 ${
                lang === "en"
                  ? isScrolled
                    ? "text-primary font-bold"
                    : "text-white font-bold"
                  : isScrolled
                  ? "text-body/50 hover:text-body"
                  : "text-white/50 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className={`inline-flex items-center justify-center px-5 py-2 rounded-sm border transition-all duration-300 font-jakarta text-sm font-medium ${
              isScrolled
                ? "border-primary text-primary hover:bg-primary hover:text-white"
                : "border-white text-white hover:bg-white hover:text-heading"
            }`}
          >
            {t.nav.consult[lang]}
          </a>
        </div>

        {/* Hamburger */}
        <button
          ref={hamburgerRef}
          type="button"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-11 h-11 ${textColor} transition-colors duration-300`}
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 top-20 bg-surface/60 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-drawer"
              ref={drawerRef}
              initial={shouldReduceMotion ? false : { y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { y: -20, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
              className="md:hidden fixed top-20 left-0 right-0 z-50 bg-background border-b border-primary/10 shadow-md"
            >
              <ul className="section-container flex flex-col py-6 gap-4">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.href}>
                    <a
                      ref={index === 0 ? firstMenuItemRef : undefined}
                      href={item.href}
                      aria-current={
                        activeSection === item.href.slice(1)
                          ? "page"
                          : undefined
                      }
                      onClick={closeMenu}
                      className="block font-jakarta text-base font-medium text-heading hover:text-primary transition-colors duration-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2 border-t border-primary/10">
                  <div className="flex items-center gap-3">
                    <span className="font-jakarta text-sm text-body/50">Language</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLang("id")}
                        aria-pressed={lang === "id"}
                        className={`font-grotesk text-xs tracking-widest px-3 py-1.5 rounded-sm border transition-all duration-200 ${
                          lang === "id"
                            ? "border-primary text-primary font-bold"
                            : "border-primary/20 text-body/50 hover:text-body"
                        }`}
                      >
                        ID
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang("en")}
                        aria-pressed={lang === "en"}
                        className={`font-grotesk text-xs tracking-widest px-3 py-1.5 rounded-sm border transition-all duration-200 ${
                          lang === "en"
                            ? "border-primary text-primary font-bold"
                            : "border-primary/20 text-body/50 hover:text-body"
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center w-full px-5 py-3 rounded-sm border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 font-jakarta text-sm font-medium"
                  >
                    {t.nav.consult[lang]}
                  </a>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
