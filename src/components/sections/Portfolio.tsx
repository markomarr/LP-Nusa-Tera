"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";

export default function Portfolio() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations.portfolio;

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

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          const categoryKey = project.category as keyof typeof t.categories;
          const displayCategory = t.categories[categoryKey]?.[lang] ?? project.category;
          return (
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            whileHover="hover"
            className="group relative aspect-[4/5] rounded-sm overflow-hidden cursor-pointer"
          >
            <motion.div
              variants={
                shouldReduceMotion
                  ? undefined
                  : { hover: { scale: 1.05 } }
              }
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <Image
                src={project.imageUrl}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              variants={
                shouldReduceMotion
                  ? undefined
                  : { hover: { opacity: 1 }, initial: { opacity: 0 } }
              }
              initial="initial"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)",
                opacity: shouldReduceMotion ? 1 : undefined,
              }}
            />

            <motion.div
              variants={
                shouldReduceMotion
                  ? undefined
                  : {
                      hover: { y: 0, opacity: 1 },
                      initial: { y: 10, opacity: 0 },
                    }
              }
              initial="initial"
              transition={{ duration: 0.3 }}
              className="absolute bottom-0 left-0 right-0 p-5"
              style={
                shouldReduceMotion
                  ? { transform: "none", opacity: 1 }
                  : undefined
              }
            >
              <p className="label-caps text-gold">{displayCategory}</p>
              <h3 className="mt-1 font-newsreader text-xl text-white">
                {project.name}
              </h3>
              <p className="mt-1 font-jakarta text-sm text-white/70">
                {project.location}
              </p>
            </motion.div>
          </motion.div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <p className="font-jakarta text-body mb-4">
          {t.ctaLabel[lang]}
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 font-jakarta font-medium"
        >
          {t.cta[lang]}
        </a>
      </div>
    </div>
  );
}
