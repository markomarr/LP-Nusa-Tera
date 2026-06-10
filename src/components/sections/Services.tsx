"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/data/services";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations.services;

  return (
    <div className="section-container section-padding">
      <div className="max-w-2xl">
        <p className="label-caps text-primary">{t.label[lang]}</p>
        <h2 className="mt-4 font-newsreader font-light text-4xl md:text-5xl text-heading">
          {t.headline[lang]}
        </h2>
        <p className="mt-4 font-jakarta text-body leading-relaxed">
          {t.subheadline[lang]}
        </p>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : containerVariants}
        initial={shouldReduceMotion ? undefined : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, margin: "-100px" }}
        className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
      >
        {services.map((service, index) => {
          const item = t.items[index];
          return (
            <motion.div
              key={service.id}
              variants={shouldReduceMotion ? undefined : cardVariants}
              className="border border-primary/15 rounded-sm p-6 md:p-8 hover:border-primary hover:bg-primary/5 transition-all duration-300"
            >
              <span className="material-symbols-outlined text-primary text-[32px]">
                {service.icon}
              </span>
              <h3 className="mt-4 font-jakarta font-semibold text-heading">
                {item.title[lang]}
              </h3>
              <p className="mt-2 font-jakarta text-body text-sm leading-relaxed">
                {item.description[lang]}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
