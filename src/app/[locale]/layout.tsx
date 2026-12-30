import type { Metadata } from "next";
import localFont from "next/font/local";
import { locales, type Locale, getDictionary, isRtl } from "@/lib/i18n";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";

// Fonts are self-hosted on purpose. next/font/google downloads them from Google
// on every build, so a brief network problem there fails the whole deployment.
const dmSans = localFont({
  src: "../../fonts/DMSans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "300 700",
});

const playfair = localFont({
  src: "../../fonts/PlayfairDisplay-latin.woff2",
  variable: "--font-playfair",
  weight: "400 700",
  adjustFontFallback: "Times New Roman",
});

// Noto Sans Arabic comes as separate files for Arabic and Latin characters.
const notoArabic = localFont({
  src: "../../fonts/NotoSansArabic-arabic.woff2",
  variable: "--font-arabic",
  weight: "300 700",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1",
    },
  ],
});

const notoArabicLatin = localFont({
  src: "../../fonts/NotoSansArabic-latin.woff2",
  variable: "--font-arabic-latin",
  weight: "300 700",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const loc = locale as Locale;
  const rtl = isRtl(loc);

  return (
    <html lang={loc} dir={rtl ? "rtl" : "ltr"}>
      <body
        className={`${dmSans.variable} ${playfair.variable} ${notoArabic.variable} ${notoArabicLatin.variable} antialiased ${rtl ? "font-arabic" : ""}`}
      >
        <LocaleProvider locale={loc}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
