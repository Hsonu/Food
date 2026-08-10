"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";

const productKeys = [
  "potato",
  "tomato",
  "greenChilli",
  "redChilli",
  "mint",
  "greenVegetables",
  "cucumber",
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

export default function FeaturedProducts() {
  const t = useTranslations("products");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section ref={ref} className="section-padding bg-cream relative overflow-hidden" id="products">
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

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${productImages[key]}')`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent opacity-80" />
                </div>

                {/* Content */}
                <div className="p-5 relative">
                  <h3 className="text-white text-lg font-semibold mb-1">
                    {t(`items.${key}.name`)}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2">
                    {t(`items.${key}.shortDesc`)}
                  </p>

                  {/* Explore Link */}
                  <div className="flex items-center gap-2 text-gold text-sm font-medium">
                    <span>{t("explore")}</span>
                    <ArrowIcon
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 px-8 py-4 border border-luxury-green/20 text-luxury-green font-medium text-sm tracking-wider uppercase hover:bg-luxury-green hover:text-white transition-all duration-300 rounded-sm"
          >
            {t("viewAll")}
            <ArrowIcon size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
