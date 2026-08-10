"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Droplets, TreePine, Leaf, Recycle, Trash2, Mountain } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const pillarIcons = [Droplets, TreePine, Leaf, Recycle, Trash2, Mountain];
const pillarKeys = ["water", "farming", "local", "practices", "waste", "soil"] as const;

export default function SustainabilityPage() {
  const t = useTranslations("sustainability");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-emerald-dark overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-15"
              style={{ backgroundImage: "url('/images/farm-field.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark via-emerald-dark/90 to-emerald-dark" />
          </div>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
                {t("tag")}
              </span>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t("headline")}
              </h1>
              <div className="w-16 h-px bg-gold mx-auto mb-6" />
              <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
                {t("subtext")}
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </section>

        {/* Pillars */}
        <section ref={ref} className="section-padding bg-cream">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {pillarKeys.map((key, index) => {
                const Icon = pillarIcons[index];
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 25 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group p-10 bg-white border border-emerald-dark/5 rounded-sm hover:border-gold/20 transition-all duration-500 hover:shadow-lg"
                  >
                    <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/5 transition-colors duration-500">
                      <Icon size={28} className="text-luxury-green" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-dark-text text-xl font-semibold mb-3">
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
      </main>
      <Footer />
    </>
  );
}
