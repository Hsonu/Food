"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Sprout, Sun, Scissors, ShieldCheck, Truck } from "lucide-react";

const processIcons = [Sprout, Sun, Scissors, ShieldCheck, Truck];
const processKeys = ["seed", "growth", "harvest", "quality", "delivery"] as const;

export default function FarmStory() {
  const t = useTranslations("farms");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-emerald-dark relative overflow-hidden" id="farms">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
            {t("tag")}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span className="block">{t("headline")}</span>
            <span className="block gold-gradient-text mt-2">{t("headlineLine2")}</span>
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-white/40 text-base max-w-2xl mx-auto leading-relaxed">
            {t("subtext")}
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {processKeys.map((key, index) => {
              const Icon = processIcons[index];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="text-center relative"
                >
                  {/* Icon Circle */}
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-gold/20 flex items-center justify-center bg-forest/50 relative z-10">
                    <Icon size={32} className="text-gold" strokeWidth={1.5} />
                  </div>

                  {/* Step Number */}
                  <span className="text-gold/30 text-xs font-medium tracking-widest uppercase mb-2 block">
                    0{index + 1}
                  </span>

                  {/* Title */}
                  <h3 className="text-white text-base font-semibold mb-2">
                    {t(`process.${key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-white/40 text-sm leading-relaxed max-w-[220px] mx-auto">
                    {t(`process.${key}.desc`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
