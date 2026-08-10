"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const productKeys = [
  "potato", "tomato", "greenChilli", "redChilli", "mint", "greenVegetables", "cucumber",
] as const;

const productImages: Record<string, string> = {
  potato: "/images/products/potato.jpg",
  tomato: "/images/products/tomato.jpg",
  greenChilli: "/images/products/green-chilli.jpg",
  redChilli: "/images/products/red-chilli.jpg",
  mint: "/images/products/mint.jpg",
  greenVegetables: "/images/products/green-vegetables.jpg",
  cucumber: "/images/products/cucumber.jpg",
};

export default function ProductsPage() {
  const t = useTranslations("products");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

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
              style={{ backgroundImage: "url('/images/products/tomato.jpg')" }}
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

        {/* Products Grid */}
        <section ref={ref} className="section-padding bg-cream">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {productKeys.map((key, index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <Link
                    href={`/${locale}/products/${t(`items.${key}.slug`)}`}
                    className="group block bg-forest rounded-sm overflow-hidden border border-transparent hover:border-gold/30 transition-all duration-500"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url('${productImages[key]}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-white text-xl font-semibold mb-2">
                        {t(`items.${key}.name`)}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2">
                        {t(`items.${key}.shortDesc`)}
                      </p>
                      <div className="flex items-center gap-2 text-gold text-sm font-medium">
                        <span>{t("explore")}</span>
                        <ArrowIcon size={14} className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
