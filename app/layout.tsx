import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Manrope({
  subsets: ["cyrillic", "latin"],
  variable: "--font-sans",
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Настя — психолог онлайн";
const description =
  "Психологическое консультирование онлайн. Место для тех, кто хочет научиться быть собой.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, locale: "ru_RU", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f2f1ef" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
