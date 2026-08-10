"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "products", href: "/products" },
  { key: "farms", href: "/farms" },
  { key: "sustainability", href: "/sustainability" },
  { key: "quality", href: "/quality" },
  { key: "contact", href: "/contact" },
];

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const altLocale = locale === "en" ? "ar" : "en";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const getLocalizedPath = (href: string) => {
    return `/${locale}${href === "/" ? "" : href}`;
  };

  const getSwitchedLocalePath = () => {
    const currentPath = pathname.replace(`/${locale}`, "") || "/";
    return `/${altLocale}${currentPath === "/" ? "" : currentPath}`;
  };

  const isActive = (href: string) => {
    const localizedHref = getLocalizedPath(href);
    if (href === "/") return pathname === localizedHref || pathname === `/${locale}`;
    return pathname.startsWith(localizedHref);
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark border-b border-gold/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link
              href={getLocalizedPath("/")}
              className="relative z-10 flex items-center gap-3"
              aria-label="TMA Agricultural Home"
            >
              <Image
                src="/images/logo.png"
                alt="TMA Agricultural"
                width={140}
                height={50}
                className="h-10 lg:h-12 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={getLocalizedPath(item.href)}
                  className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-sm ${
                    isActive(item.href)
                      ? "text-gold"
                      : "text-white/80 hover:text-gold"
                  }`}
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-5">
              {/* Language Switcher */}
              <Link
                href={getSwitchedLocalePath()}
                className="text-sm font-medium text-white/70 hover:text-gold transition-colors duration-300 tracking-wide"
                aria-label={`Switch to ${altLocale === "ar" ? "Arabic" : "English"}`}
              >
                {t("langSwitch")}
              </Link>

              <div className="w-px h-5 bg-white/20" />

              {/* Contact CTA */}
              <Link
                href={getLocalizedPath("/contact")}
                className="px-6 py-2.5 text-sm font-medium tracking-wide border border-gold/40 text-gold hover:bg-gold hover:text-emerald-dark transition-all duration-300 rounded-sm"
              >
                {t("contactUs")}
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative z-10 p-2 text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-emerald-dark/95 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: locale === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-y-0 right-0 rtl:right-auto rtl:left-0 w-full max-w-sm bg-emerald-dark border-l rtl:border-l-0 rtl:border-r border-gold/10 flex flex-col"
            >
              <div className="pt-24 px-8 flex-1 flex flex-col">
                <div className="flex flex-col gap-2">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 + 0.2 }}
                    >
                      <Link
                        href={getLocalizedPath(item.href)}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-3 text-lg font-medium tracking-wide transition-colors ${
                          isActive(item.href)
                            ? "text-gold"
                            : "text-white/80 hover:text-gold"
                        }`}
                      >
                        {t(item.key)}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gold/10 flex flex-col gap-4">
                  <Link
                    href={getSwitchedLocalePath()}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-white/60 hover:text-gold transition-colors"
                  >
                    {t("langSwitch")}
                  </Link>

                  <Link
                    href={getLocalizedPath("/contact")}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-gold/40 text-gold hover:bg-gold hover:text-emerald-dark transition-all duration-300 rounded-sm"
                  >
                    {t("contactUs")}
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
