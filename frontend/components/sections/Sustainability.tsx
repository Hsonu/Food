"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Droplets, TreePine, Leaf, Recycle, Trash2, Mountain } from "lucide-react";

const pillarIcons = [Droplets, TreePine, Leaf, Recycle, Trash2, Mountain];
const pillarKeys = ["water", "farming", "local", "practices", "waste", "soil"] as const;

export default function Sustainability() {
  const t = useTranslations("sustainability");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden" id="sustainability">
      {/* Subtle leaf decoration */}
      <div className="absolute top-20 right-10 rtl:right-auto rtl:left-10 opacity-[0.03] pointer-events-none">
        <Leaf size={300} strokeWidth={0.5} />
      </div>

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
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-text mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t("headline")}
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-dark-text/50 text-base max-w-2xl mx-auto leading-relaxed">
            {t("subtext")}
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillarKeys.map((key, index) => {
            const Icon = pillarIcons[index];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-8 border border-emerald-dark/5 rounded-sm hover:border-gold/20 transition-all duration-500 bg-white hover:shadow-lg"
              >
                <div className="w-14 h-14 rounded-full border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/5 transition-colors duration-500">
                  <Icon size={24} className="text-luxury-green" strokeWidth={1.5} />
                </div>
                <h3 className="text-dark-text text-lg font-semibold mb-3">
                  {t(`pillars.${key}.title`)}
                </h3>
                <p className="text-dark-text/50 text-sm leading-relaxed">
                  {t(`pillars.${key}.desc`)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
