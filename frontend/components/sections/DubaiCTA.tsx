"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function DubaiCTA() {
  const t = useTranslations("dubai");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section ref={ref} className="section-padding bg-cream relative overflow-hidden" id="dubai-cta">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="relative bg-emerald-dark rounded-sm overflow-hidden p-12 lg:p-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(201,162,77,0.3) 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative z-10 text-center max-w-3xl mx-auto"
          >
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="block">{t("headline")}</span>
              <span className="block gold-gradient-text mt-2">{t("headlineLine2")}</span>
            </h2>
            <div className="w-16 h-px bg-gold mx-auto mb-8" />
            <p className="text-white/50 text-base lg:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              {t("subtext")}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-3 px-10 py-4 bg-gold text-emerald-dark font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-all duration-300 rounded-sm"
            >
              {t("cta")}
              <ArrowIcon size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
