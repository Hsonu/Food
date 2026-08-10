"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Leaf, Lightbulb, Handshake } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const valueIcons = [ShieldCheck, Leaf, Lightbulb, Handshake];
const valueKeys = ["quality", "sustainability", "innovation", "trust"] as const;

export default function AboutPage() {
  const t = useTranslations("about");
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const missionRef = useRef<HTMLDivElement>(null);
  const missionInView = useInView(missionRef, { once: true, margin: "-80px" });
  const valuesRef = useRef<HTMLDivElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-emerald-dark overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: "url('/images/farm-field.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark via-emerald-dark/90 to-emerald-dark" />
          </div>

          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
                {t("heroTag")}
              </span>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <span className="block">{t("heroHeadline")}</span>
                <span className="block gold-gradient-text mt-2">{t("heroHeadlineLine2")}</span>
              </h1>
              <div className="w-16 h-px bg-gold mb-6" />
              <p className="text-white/50 text-lg leading-relaxed max-w-2xl">
                {t("heroSubtext")}
              </p>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </section>

        {/* Mission Section */}
        <section ref={missionRef} className="section-padding bg-white">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={missionInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-sm overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/farm-field.jpg')" }}
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 rtl:-right-auto rtl:-left-4 w-2/3 h-2/3 border border-gold/20 rounded-sm -z-10" />
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={missionInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
                  {t("mission.tag")}
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-dark-text mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {t("mission.headline")}
                </h2>
                <div className="w-16 h-px bg-gold mb-8" />
                <p className="text-dark-text/60 text-base leading-relaxed mb-4">
                  {t("mission.text")}
                </p>
                <p className="text-dark-text/60 text-base leading-relaxed">
                  {t("mission.text2")}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="section-padding bg-cream">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={valuesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
                {t("values.tag")}
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-dark-text mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t("values.headline")}
              </h2>
              <div className="w-16 h-px bg-gold mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {valueKeys.map((key, index) => {
                const Icon = valueIcons[index];
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 25 }}
                    animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-8 bg-white border border-emerald-dark/5 rounded-sm hover:border-gold/20 transition-all duration-500 hover:shadow-lg"
                  >
                    <div className="w-14 h-14 rounded-full border border-gold/20 flex items-center justify-center mb-5">
                      <Icon size={24} className="text-luxury-green" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-dark-text text-xl font-semibold mb-3">
                      {t(`values.${key}.title`)}
                    </h3>
                    <p className="text-dark-text/50 text-sm leading-relaxed">
                      {t(`values.${key}.desc`)}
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
