import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://adms-studio.vercel.app"
).replace(/\/+$/, "");

const ogImageUrl = `${siteUrl}/brand/og-share.jpg`;

export const viewport: Viewport = {
  themeColor: "#071426",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ADMS Studio — Diseño Web Inmersivo y Scroll-Driven",
    template: "%s | ADMS Studio",
  },
  description:
    "Creamos sitios web cinematográficos, tiendas online y experiencias digitales a medida para marcas y proyectos ambiciosos.",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: siteUrl,
    siteName: "ADMS Studio",
    title: "ADMS Studio — Diseño Web Inmersivo y Scroll-Driven",
    description:
      "Creamos sitios web cinematográficos, tiendas online y experiencias digitales a medida para marcas y proyectos ambiciosos.",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ADMS Studio — Diseño Web Inmersivo y Scroll-Driven",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADMS Studio — Diseño Web Inmersivo y Scroll-Driven",
    description:
      "Creamos sitios web cinematográficos, tiendas online y experiencias digitales a medida para marcas y proyectos ambiciosos.",
    images: [ogImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#071426] font-sans text-[#F8F9FA] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
