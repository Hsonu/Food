"use client";

import { useState, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

const productOptions = [
  { en: "Potato", ar: "البطاطس" },
  { en: "Tomato", ar: "الطماطم" },
  { en: "Green Chilli", ar: "الفلفل الأخضر الحار" },
  { en: "Red Chilli", ar: "الفلفل الأحمر الحار" },
  { en: "Mint", ar: "النعناع" },
  { en: "Green Vegetables", ar: "الخضروات الخضراء" },
  { en: "Cucumber", ar: "الخيار" },
];

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", company: "", email: "", phone: "", product: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyles =
    "w-full px-4 py-3.5 bg-white border border-emerald-dark/10 text-dark-text text-sm rounded-sm placeholder:text-dark-text/30 focus:outline-none focus:border-gold/50 transition-colors duration-300";

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-emerald-dark overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-dark via-forest to-emerald-dark" />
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

        {/* Contact Content */}
        <section ref={ref} className="section-padding bg-cream">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7 }}
                className="lg:col-span-2"
              >
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-dark-text/70 mb-2">
                        {t("form.name")} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputStyles}
                        id="contact-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-text/70 mb-2">
                        {t("form.company")}
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={inputStyles}
                        id="contact-company"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-dark-text/70 mb-2">
                        {t("form.email")} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputStyles}
                        id="contact-email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-text/70 mb-2">
                        {t("form.phone")}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputStyles}
                        id="contact-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-text/70 mb-2">
                      {t("form.product")}
                    </label>
                    <select
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className={inputStyles}
                      id="contact-product"
                    >
                      <option value="">{t("form.productPlaceholder")}</option>
                      {productOptions.map((p) => (
                        <option key={p.en} value={p.en}>
                          {locale === "ar" ? p.ar : p.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-text/70 mb-2">
                      {t("form.message")} *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={inputStyles}
                      id="contact-message"
                    />
                  </div>

                  {/* Status Messages */}
                  {status === "success" && (
                    <div className="p-4 bg-luxury-green/10 border border-luxury-green/20 rounded-sm text-luxury-green text-sm">
                      {t("form.success")}
                    </div>
                  )}
                  {status === "error" && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-red-600 text-sm">
                      {t("form.error")}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-emerald-dark font-semibold text-sm tracking-wider uppercase hover:bg-gold-light transition-all duration-300 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    id="contact-submit"
                  >
                    <Send size={16} />
                    {status === "sending" ? t("form.sending") : t("form.submit")}
                  </button>
                </form>
              </motion.div>

              {/* Contact Info Sidebar */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <div className="space-y-8">
                  {/* Contact Cards */}
                  <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                        <Mail size={16} className="text-gold" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-text mb-1">{t("info.email")}</h4>
                        <p className="text-dark-text/50 text-sm">info@tmaagricultural.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                        <Phone size={16} className="text-gold" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-text mb-1">{t("info.phone")}</h4>
                        <p className="text-dark-text/50 text-sm">+971 XX XXX XXXX</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                        <MapPin size={16} className="text-gold" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-text mb-1">{t("info.location")}</h4>
                        <p className="text-dark-text/50 text-sm">Dubai, United Arab Emirates</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white border border-emerald-dark/5 rounded-sm">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                        <Clock size={16} className="text-gold" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-text mb-1">{t("info.hours")}</h4>
                        <p className="text-dark-text/50 text-sm">{t("info.hoursValue")}</p>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-luxury-green text-white font-medium text-sm tracking-wider rounded-sm hover:bg-emerald-dark transition-all duration-300"
                    id="contact-whatsapp"
                  >
                    <MessageCircle size={18} />
                    {t("whatsapp")}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
