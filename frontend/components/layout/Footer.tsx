"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Mail, Phone, MapPin } from "lucide-react";

const footerNav = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "farms", href: "/farms" },
  { key: "sustainability", href: "/sustainability" },
  { key: "quality", href: "/quality" },
  { key: "contact", href: "/contact" },
];

const productLinks = [
  { name: "Potato", nameAr: "البطاطس", slug: "potato" },
  { name: "Tomato", nameAr: "الطماطم", slug: "tomato" },
  { name: "Green Chilli", nameAr: "الفلفل الأخضر", slug: "green-chilli" },
  { name: "Cucumber", nameAr: "الخيار", slug: "cucumber" },
  { name: "Mint", nameAr: "النعناع", slug: "mint" },
];

export default function Footer() {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const locale = useLocale();

  const getLocalizedPath = (href: string) => {
    return `/${locale}${href === "/" ? "" : href}`;
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-emerald-dark text-white relative" role="contentinfo">
      {/* Gold Top Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href={getLocalizedPath("/")} className="inline-block mb-6">
              <Image
                src="/images/logo.png"
                alt="TMA Agricultural"
                width={160}
                height={55}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-sm font-semibold tracking-wider uppercase mb-6">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-3">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={getLocalizedPath(item.href)}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {navT(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-gold text-sm font-semibold tracking-wider uppercase mb-6">
              {t("ourProducts")}
            </h4>
            <ul className="space-y-3">
              {productLinks.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={getLocalizedPath(`/products/${product.slug}`)}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {locale === "ar" ? product.nameAr : product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-gold text-sm font-semibold tracking-wider uppercase mb-6">
              {t("getInTouch")}
            </h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm">Dubai, UAE</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm">info@tmaagricultural.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm">+971 XX XXX XXXX</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <h5 className="text-white/70 text-sm font-medium mb-3">
                {t("newsletter")}
              </h5>
              <p className="text-white/40 text-xs mb-3">
                {t("newsletterText")}
              </p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/10 text-white text-sm rounded-sm placeholder:text-white/30 focus:outline-none focus:border-gold/40 transition-colors"
                  aria-label={t("emailPlaceholder")}
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold text-emerald-dark text-sm font-medium rounded-sm hover:bg-gold-light transition-colors"
                >
                  {t("subscribe")}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} TMA Agricultural. {t("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={getLocalizedPath("/")}
              className="text-white/30 hover:text-white/50 text-xs transition-colors"
            >
              {t("privacy")}
            </Link>
            <Link
              href={getLocalizedPath("/")}
              className="text-white/30 hover:text-white/50 text-xs transition-colors"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
