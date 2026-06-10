"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { getWhatsAppUrl } from "@/lib/hooks";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headlineVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8 } },
};

const subheadlineVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, delay: 0.3 } },
};

const ctaVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, delay: 0.6 } },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { lang } = useLanguage();
  const t = translations.hero;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section
      ref={containerRef}
      style={{ minHeight: "100dvh" }}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=60&auto=format&fit=crop"
          alt="Ruang interior arsitektur premium bergaya Warm Minimalism Nusantara dari Nusa Tera Studio"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <motion.div
        style={{ y: shouldReduceMotion ? 0 : y }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 section-container py-32"
      >
        <motion.h1
          variants={headlineVariants}
          className="font-newsreader italic font-light text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight text-white whitespace-pre-line"
        >
          {t.headline[lang]}
        </motion.h1>

        <motion.p
          variants={subheadlineVariants}
          className="mt-6 font-jakarta text-lg md:text-xl text-white/90 max-w-2xl"
        >
          {t.subheadline[lang]}
        </motion.p>

        <motion.div
          variants={ctaVariants}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href={getWhatsAppUrl("hero")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mulai konsultasi via WhatsApp dengan Nusa Tera Studio"
            className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-primary hover:bg-primary-light text-white font-jakarta font-medium transition-colors duration-300"
          >
            {t.ctaPrimary[lang]}
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-white/70 hover:border-white text-white font-jakarta font-medium transition-colors duration-300"
          >
            {t.ctaSecondary[lang]}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
