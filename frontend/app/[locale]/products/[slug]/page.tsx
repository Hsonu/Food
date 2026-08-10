"use client";

import { use } from "react";
import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft, Sprout, ShieldCheck, Sparkles, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const productImages: Record<string, string> = {
  potato: "/images/products/potato.jpg",
  tomato: "/images/products/tomato.jpg",
  "green-chilli": "/images/products/green-chilli.jpg",
  "red-chilli": "/images/products/red-chilli.jpg",
  mint: "/images/products/mint.jpg",
  "green-vegetables": "/images/products/green-vegetables.jpg",
  cucumber: "/images/products/cucumber.jpg",
};

const slugToKey: Record<string, string> = {
  potato: "potato",
  tomato: "tomato",
  "green-chilli": "greenChilli",
  "red-chilli": "redChilli",
  mint: "mint",
  "green-vegetables": "greenVegetables",
  cucumber: "cucumber",
};

const detailIcons = [Sprout, ShieldCheck, Sparkles, Clock, MapPin];
const detailKeys = ["overview", "growingProcess", "quality", "freshness", "availability"] as const;
const detailLabels = {
  overview: "Overview",
  growingProcess: "Growing Process",
  quality: "Quality",
  freshness: "Freshness",
  availability: "Availability",
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug } = use(params);
  const t = useTranslations("products");
  const locale = useLocale();
  const productKey = slugToKey[slug] || "potato";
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
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage: `url('${productImages[slug] || "/images/products/potato.jpg"}')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark/80 via-emerald-dark/70 to-emerald-dark" />
          </div>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-white/40 text-sm mb-6">
                <Link href={`/${locale}/products`} className="hover:text-gold transition-colors">
                  {t("tag")}
                </Link>
                <span>/</span>
                <span className="text-white/60">{t(`items.${productKey}.name`)}</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t(`items.${productKey}.name`)}
              </h1>
              <div className="w-16 h-px bg-gold mb-6" />
              <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
                {t(`items.${productKey}.shortDesc`)}
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </section>

        {/* Product Details */}
        <section ref={ref} className="section-padding bg-white">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {detailKeys.map((key, index) => {
                  const Icon = detailIcons[index];
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 25 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center">
                          <Icon size={18} className="text-gold" strokeWidth={1.5} />
                        </div>
                        <h2 className="text-xl font-semibold text-dark-text">
                          {detailLabels[key]}
                        </h2>
                      </div>
                      <p className="text-dark-text/60 leading-relaxed pl-13 rtl:pl-0 rtl:pr-13">
                        {t(`items.${productKey}.${key}`)}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28">
                  {/* Product Image */}
                  <div className="aspect-square rounded-sm overflow-hidden mb-6">
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${productImages[slug] || "/images/products/potato.jpg"}')`,
                      }}
                    />
                  </div>

                  {/* CTAs */}
                  <div className="space-y-3">
                    <Link
                      href={`/${locale}/contact`}
                      className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gold text-emerald-dark font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-all duration-300 rounded-sm"
                    >
                      {t("requestInfo")}
                    </Link>
                    <Link
                      href={`/${locale}/contact`}
                      className="flex items-center justify-center gap-2 w-full px-6 py-4 border border-luxury-green/20 text-luxury-green font-medium text-sm tracking-wider uppercase hover:bg-luxury-green/5 transition-all duration-300 rounded-sm"
                    >
                      {t("contactTeam")}
                      <ArrowIcon size={14} />
                    </Link>
                  </div>

                  {/* Other Products */}
                  <div className="mt-8 pt-8 border-t border-emerald-dark/5">
                    <h4 className="text-sm font-semibold text-dark-text/60 uppercase tracking-wider mb-4">
                      Other Products
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(slugToKey)
                        .filter(([s]) => s !== slug)
                        .slice(0, 4)
                        .map(([s, k]) => (
                          <Link
                            key={s}
                            href={`/${locale}/products/${s}`}
                            className="flex items-center gap-2 text-sm text-dark-text/50 hover:text-gold transition-colors py-1"
                          >
                            <ArrowIcon size={12} />
                            {t(`items.${k}.name`)}
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
