"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";

const pillarKeys = ["freshness", "control", "cultivation", "standards", "hygiene", "supply"] as const;

export default function QualityStandards() {
  const t = useTranslations("quality");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-forest relative overflow-hidden" id="quality">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
            {t("tag")}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t("headline")}
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-white/40 text-base max-w-2xl mx-auto leading-relaxed">
            {t("subtext")}
          </p>
        </motion.div>

        {/* Quality Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillarKeys.map((key, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group p-8 border border-white/5 rounded-sm hover:border-gold/20 transition-all duration-500 bg-emerald-dark/30"
            >
              {/* Gold Check Icon */}
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-5 bg-gold/5 group-hover:bg-gold/10 transition-colors duration-500">
                <Check size={20} className="text-gold" strokeWidth={2} />
              </div>
              <h3 className="text-white text-lg font-semibold mb-3">
                {t(`pillars.${key}.title`)}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {t(`pillars.${key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
