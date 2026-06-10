"use client";

import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations;

  const navItems = [
    { label: t.nav.about[lang], href: "#about" },
    { label: t.nav.portfolio[lang], href: "#portfolio" },
    { label: t.nav.services[lang], href: "#services" },
    { label: t.nav.process[lang], href: "#process" },
  ];

  return (
    <footer className="bg-surface text-white">
      <div className="section-container py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <a href="#" className="inline-flex items-baseline gap-2">
            <span className="font-newsreader italic text-2xl">Nusa Tera</span>
            <span className="font-grotesk text-xs tracking-widest uppercase">
              Studio
            </span>
          </a>
          <p className="mt-4 font-jakarta text-white/70 max-w-xs">
            {t.footer.tagline[lang]}
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-jakarta text-sm text-white/80 hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-jakarta text-sm text-white/70">
            +62 882-0078-5504
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-container py-6">
          <p className="font-jakarta text-xs text-white/50 text-center md:text-left">
            {t.footer.copyright[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
