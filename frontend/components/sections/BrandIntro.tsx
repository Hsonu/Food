"use client";

import { useRef, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;

    // Check if value is a number
    const numericPart = value.replace(/[^0-9]/g, "");
    const prefix = value.replace(/[0-9]+.*/, "");
    const suffixPart = value.replace(/.*[0-9]/, "");

    if (numericPart) {
      const target = parseInt(numericPart);
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += target / steps;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setDisplay(`${prefix}${Math.floor(current)}${suffixPart}`);
      }, stepDuration);

      return () => clearInterval(timer);
    } else {
      setDisplay(value);
    }
  }, [inView, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function BrandIntro() {
  const t = useTranslations("brandIntro");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: t("stats.productsValue"), label: t("stats.products") },
    { value: t("stats.qualityValue"), label: t("stats.quality") },
    { value: t("stats.sustainabilityValue"), label: t("stats.sustainability") },
    { value: t("stats.locationValue"), label: t("stats.location") },
  ];

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden" id="about-intro">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/farm-field.jpg')" }}
              />
              <div className="absolute inset-0 bg-emerald-dark/20" />
            </div>
            {/* Decorative Gold Frame */}
            <div className="absolute -bottom-4 -right-4 rtl:-right-auto rtl:-left-4 w-2/3 h-2/3 border border-gold/20 rounded-sm -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Tag */}
            <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
              {t("tag")}
            </span>

            {/* Heading */}
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-text leading-tight mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="block">{t("headline")}</span>
              <span className="block text-luxury-green mt-1">{t("headlineLine2")}</span>
            </h2>

            {/* Gold Line */}
            <div className="w-16 h-px bg-gold mb-8" />

            {/* Description */}
            <p className="text-dark-text/60 text-base leading-relaxed mb-4">
              {t("description")}
            </p>
            <p className="text-dark-text/60 text-base leading-relaxed mb-10">
              {t("description2")}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="p-4 border border-emerald-dark/5 rounded-sm"
                >
                  <div className="text-2xl lg:text-3xl font-bold text-luxury-green mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-dark-text/50 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
