import type { Metadata } from "next";
import { Space_Grotesk, Vazirmatn } from "next/font/google";
import { SiteFrame } from "@/components/lusion/SiteFrame";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazir",
  display: "swap",
});

const description =
  "Bilingual portfolio of Saeed Mahjobi. From hand-coded pages in 2020 to AI-native ventures and offline-first software.";

export const metadata: Metadata = {
  title: "Saeed Mahjobi — Interactive portfolio",
  description,
  openGraph: {
    title: "Saeed Mahjobi — Interactive portfolio",
    description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Saeed Mahjobi — Interactive portfolio",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${space.variable} ${vazir.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          <SiteFrame>{children}</SiteFrame>
        </LanguageProvider>
      </body>
    </html>
  );
}
