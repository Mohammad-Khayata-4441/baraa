import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import ar from "../../content/ar.json";
import en from "../../content/en.json";
import "../globals.css";

const notoKufiArabic = localFont({
  src: "../../public/fonts/NotoKufiArabic-Variable.ttf",
  variable: "--font-noto-kufi-arabic",
  weight: "100 900",
  display: "swap",
});

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = lang === "ar" ? ar : en;
  return {
    title: t.metadataTitle,
    description: t.metadataDescription,
    openGraph: { locale: lang === "ar" ? "ar_SY" : "en_US" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();
  return <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${notoKufiArabic.variable} ${GeistSans.variable} h-full antialiased`}><body className="min-h-full">{children}</body></html>;
}
