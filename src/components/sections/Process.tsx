"use client";

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/data/process";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const stepVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1 },
};

export default function Process() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations.process;

  return (
    <div className="section-container section-padding">
      <div className="max-w-2xl">
        <p className="label-caps text-primary">{t.label[lang]}</p>
        <h2 className="mt-4 font-newsreader font-light text-4xl md:text-5xl text-heading whitespace-pre-line">
          {t.headline[lang]}
        </h2>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : containerVariants}
        initial={shouldReduceMotion ? undefined : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, margin: "-80px" }}
        className="relative mt-16 flex flex-col md:flex-row md:items-start gap-12 md:gap-8"
      >
        {/* Vertical connector for mobile */}
        <div
          className="absolute top-2 bottom-2 left-4 w-px bg-primary/20 md:hidden"
          aria-hidden="true"
        />
        {/* Horizontal connector for desktop */}
        <div
          className="hidden md:block absolute top-4 left-0 right-0 h-px bg-primary/20"
          aria-hidden="true"
        />

        {processSteps.map((item, index) => {
          const step = t.steps[index];
          return (
            <motion.div
              key={item.step}
              variants={shouldReduceMotion ? undefined : stepVariants}
              className="relative flex-1 pl-12 md:pl-0"
            >
              <span className="absolute left-0 top-0 md:relative md:mb-6 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-xs font-grotesk z-10">
                {item.step}
              </span>
              <span
                className="hidden md:block font-grotesk text-6xl font-bold text-primary opacity-10 select-none -mt-4 mb-2"
                aria-hidden="true"
              >
                {item.step}
              </span>
              <h3 className="font-newsreader text-xl text-heading">
                {step.title[lang]}
              </h3>
              <p className="mt-2 font-jakarta text-sm text-body leading-relaxed">
                {step.description[lang]}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
