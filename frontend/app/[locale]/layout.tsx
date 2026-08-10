import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Playfair_Display, Inter, Noto_Kufi_Arabic } from "next/font/google";
import type { Metadata } from "next";
import "../globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return {
    title: isArabic
      ? "TMA الزراعية | منتجات زراعية طازجة متميزة في دبي"
      : "TMA Agricultural | Premium Fresh Produce in Dubai",
    description: isArabic
      ? "TMA الزراعية — نزرع منتجات زراعية طازجة وعالية الجودة بعناية وممارسات مستدامة في دبي، الإمارات."
      : "TMA Agricultural — Growing premium fresh vegetables and agricultural products with care, quality, and sustainable practices in Dubai, UAE.",
    keywords: isArabic
      ? "زراعة، دبي، منتجات طازجة، خضروات، TMA الزراعية"
      : "agriculture, Dubai, fresh produce, vegetables, TMA Agricultural, farming, premium",
    openGraph: {
      title: isArabic
        ? "TMA الزراعية | منتجات زراعية طازجة متميزة في دبي"
        : "TMA Agricultural | Premium Fresh Produce in Dubai",
      description: isArabic
        ? "منتجات زراعية طازجة وعالية الجودة من دبي"
        : "Premium fresh vegetables and agricultural products from Dubai",
      type: "website",
      locale: isArabic ? "ar_AE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: isArabic
        ? "TMA الزراعية"
        : "TMA Agricultural",
      description: isArabic
        ? "منتجات زراعية طازجة متميزة في دبي"
        : "Premium Fresh Produce in Dubai",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${playfair.variable} ${inter.variable} ${notoKufi.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
