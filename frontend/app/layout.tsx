import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { fetchPublicPage, fetchPublicServices, fetchPublicSettings, Service } from "@/lib/api";
import Header from "@/app/components/Header";
import { AnalyticsHead, AnalyticsBody } from "@/app/components/Analytics";

export const dynamic = "force-dynamic";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://klinikameliamedika.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Klinik Amelia Medica | Layanan Perawatan Kesehatan & Klinik Pratama",
  description: "Menghadirkan layanan medis, perawat visit ke rumah, dokter spesialis, dan klinik pratama untuk keluarga tercinta Anda secara praktis dan berlisensi resmi.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Klinik Amelia Medica",
    title: "Klinik Amelia Medica | Layanan Perawatan Kesehatan & Klinik Pratama",
    description: "Menghadirkan layanan medis, perawat visit ke rumah, dokter spesialis, dan klinik pratama untuk keluarga tercinta Anda secara praktis dan berlisensi resmi.",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let homePage = null;
  let services: Service[] = [];
  let settings: Record<string, string> = {};

  try {
    const [pageRes, servicesRes, settingsRes] = await Promise.allSettled([
      fetchPublicPage("home"),
      fetchPublicServices(),
      fetchPublicSettings(),
    ]);
    if (pageRes.status === "fulfilled") homePage = pageRes.value;
    if (servicesRes.status === "fulfilled") services = servicesRes.value;
    if (settingsRes.status === "fulfilled") settings = settingsRes.value;
  } catch (e) {
    console.warn("Failed to fetch layout dependencies:", e);
  }

  // Filter services for Navbar dropdown to follow the checklist in Home page CMS
  let displayedServices = services;
  if (homePage?.featured_services && homePage.featured_services.trim()) {
    const selectedServiceIds = homePage.featured_services
      .split(",")
      .map((id) => parseInt(id.trim(), 10))
      .filter((id) => !isNaN(id) && id > 0);
    if (selectedServiceIds.length > 0) {
      const filtered = services.filter((s) => selectedServiceIds.includes(s.id));
      if (filtered.length > 0) {
        displayedServices = filtered;
      }
    }
  }

  const companyName = settings["company_name"] || homePage?.company_name || "Klinik Amelia Medica";
  const emergencyPhone = settings["emergency_phone"] || settings["whatsapp_number"] || "628983854000";
  const siteLogo = settings["site_logo"] || "/Logo-Persegi-Panjang.jpeg";
  const siteLogoSquare = settings["site_logo_square"] || settings["site_logo"] || "/Logo-Persegi.jpeg";

  return (
    <html lang="id" className={`${outfit.variable} ${inter.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col font-sans">
        <AnalyticsBody />

        {/* Soft layout backdrop decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Global Navigation Header Component */}
        <Header companyName={companyName} services={displayedServices} emergencyPhone={emergencyPhone} logoUrl={siteLogo} />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 relative">
          {children}
        </main>

        {/* Global Footer (Image 1 footer links) */}
        <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <img
                src={siteLogoSquare}
                alt={companyName}
                className="w-10 h-10 object-contain rounded-xl shadow-xs border border-slate-100 dark:border-slate-800 bg-white"
              />
              <span className="font-outfit font-bold text-teal-800 dark:text-teal-400 text-base">{companyName}</span>
            </div>
            
            {/* Clinical footer links */}
            <nav className="flex flex-wrap gap-6 font-medium text-slate-500 dark:text-slate-400 text-xs">
              <Link href="/company-profile" className="hover:text-teal-700 dark:hover:text-teal-400">Lokasi Hub</Link>
              <Link href="/services" className="hover:text-teal-700 dark:hover:text-teal-400">Jam Layanan</Link>
              <Link href="#" className="hover:text-teal-700 dark:hover:text-teal-400">Kebijakan Privasi</Link>
              <Link href="#" className="hover:text-teal-700 dark:hover:text-teal-400">Syarat & Ketentuan</Link>
              <Link href="#" className="hover:text-teal-700 dark:hover:text-teal-400">Hak Pasien</Link>
            </nav>

            <p className="text-xs">&copy; {new Date().getFullYear()} {companyName}. Hak Cipta Dilindungi.</p>
          </div>
        </footer>

        <AnalyticsHead />
      </body>
    </html>
  );
}
