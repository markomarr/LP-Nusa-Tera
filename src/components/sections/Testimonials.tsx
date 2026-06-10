"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials, stats } from "@/data/testimonials";
import { useCounterAnimation } from "@/lib/hooks";
import { useLanguage } from "@/lib/language";
import { translations } from "@/data/translations";
import { Stat } from "@/types";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

function StatCard({ stat, label }: { stat: Stat; label: string }) {
  const shouldReduceMotion = useReducedMotion();
  const { count, ref } = useCounterAnimation(stat.numericValue);

  return (
    <motion.div
      ref={ref}
      variants={statVariants}
      className="border border-primary/10 p-6 md:p-8 rounded-sm"
    >
      <p className="font-newsreader text-5xl font-light text-heading">
        {shouldReduceMotion ? stat.value : `${count}${stat.suffix}`}
      </p>
      <p className="label-caps text-body mt-2">{label}</p>
    </motion.div>
  );
}

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = translations.testimonials;
  const testimonial = testimonials[0];

  return (
    <div className="section-container section-padding">
      <div className="max-w-2xl">
        <p className="label-caps text-primary">{t.label[lang]}</p>
        <h2 className="mt-4 font-newsreader font-light text-4xl md:text-5xl text-heading">
          {t.headline[lang]}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <span
            className="font-newsreader text-8xl text-primary/15 leading-none block"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="font-newsreader italic text-2xl text-surface leading-relaxed -mt-6">
            {t.quote[lang]}
          </p>
          <p className="mt-6 font-grotesk font-semibold text-heading">
            {testimonial.client}
          </p>
          <p className="label-caps text-gold mt-1">{testimonial.project}</p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-4 md:gap-6"
        >
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} label={t.stats[index].label[lang]} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
