"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations.about;

  return (
    <div className="section-container section-padding">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        {/* Left: text content */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:col-span-7"
        >
          <p className="label-caps text-primary">{t.label[lang]}</p>
          <h2 className="mt-4 font-newsreader font-light text-4xl md:text-5xl text-heading leading-tight whitespace-pre-line">
            {t.headline[lang]}
          </h2>
          <div className="mt-8 space-y-6">
            <p className="font-jakarta text-body text-base leading-[1.8] max-w-[60ch]">{t.body1[lang]}</p>
            <p className="font-jakarta text-body text-base leading-[1.8] max-w-[60ch]">{t.body2[lang]}</p>
          </div>
        </motion.div>

        {/* Right: profile */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-4 md:col-start-9"
        >
          <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
              alt="Andi Wirawan M.Arch, Principal Architect & Founder Nusa Tera Studio"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="mt-4">
            <p className="font-grotesk font-semibold text-heading">
              Andi Wirawan, M.Arch
            </p>
            <p className="label-caps text-gold mt-1">
              {t.founderTitle[lang]}
            </p>
            <p className="mt-3 font-jakarta text-sm text-body leading-relaxed">
              {t.founderBio[lang]}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
