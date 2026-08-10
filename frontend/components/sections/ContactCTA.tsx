"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function ContactCTA() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden" id="contact-cta">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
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
          <p className="text-dark-text/50 text-base max-w-2xl mx-auto leading-relaxed mb-10">
            {t("subtext")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${locale}/contact`}
              className="px-8 py-4 bg-luxury-green text-white font-medium text-sm tracking-wider uppercase hover:bg-emerald-dark transition-all duration-300 rounded-sm"
            >
              {t("form.submit")}
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-luxury-green/20 text-luxury-green font-medium text-sm tracking-wider uppercase hover:bg-luxury-green/5 transition-all duration-300 rounded-sm"
            >
              <MessageCircle size={16} />
              {t("whatsapp")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
