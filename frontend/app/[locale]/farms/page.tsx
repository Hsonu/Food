"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Sprout, Sun, Scissors, ShieldCheck, Truck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const processIcons = [Sprout, Sun, Scissors, ShieldCheck, Truck];
const processKeys = ["seed", "growth", "harvest", "quality", "delivery"] as const;

export default function FarmsPage() {
  const t = useTranslations("farms");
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
              className="absolute inset-0 bg-cover bg-center opacity-20"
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
                <span className="block">{t("headline")}</span>
                <span className="block gold-gradient-text mt-2">{t("headlineLine2")}</span>
              </h1>
              <div className="w-16 h-px bg-gold mx-auto mb-6" />
              <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
                {t("subtext")}
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </section>

        {/* Process Timeline */}
        <section ref={ref} className="section-padding bg-cream">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="space-y-16">
              {processKeys.map((key, index) => {
                const Icon = processIcons[index];
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`flex flex-col lg:flex-row items-center gap-12 ${
                      !isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Image/Visual */}
                    <div className="flex-1 w-full">
                      <div className="aspect-[16/10] rounded-sm overflow-hidden bg-forest relative">
                        <div
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: "url('/images/farm-field.jpg')" }}
                        />
                        <div className="absolute inset-0 bg-emerald-dark/40" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center bg-emerald-dark/60">
                            <Icon size={32} className="text-gold" strokeWidth={1.5} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 w-full">
                      <span className="text-gold/50 text-sm font-medium tracking-widest uppercase mb-3 block">
                        Step 0{index + 1}
                      </span>
                      <h2
                        className="text-2xl sm:text-3xl font-bold text-dark-text mb-4"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {t(`process.${key}.title`)}
                      </h2>
                      <div className="w-12 h-px bg-gold mb-4" />
                      <p className="text-dark-text/50 text-base leading-relaxed">
                        {t(`process.${key}.desc`)}
                      </p>
                    </div>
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
