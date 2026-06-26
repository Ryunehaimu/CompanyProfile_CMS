import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { fetchPublicPage, fetchPublicServices, Service } from "@/lib/api";
import Header from "@/app/components/Header";

export const dynamic = "force-dynamic";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Salam Homecare | Portal Layanan Medis & Keperawatan di Rumah",
  description: "Menghadirkan layanan medis, perawat visit ke rumah, dan apotek online 24 jam untuk keluarga tercinta Anda secara praktis dan berlisensi resmi.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let homePage = null;
  let services: Service[] = [];

  try {
    homePage = await fetchPublicPage("home");
  } catch (e) {
    console.warn("Failed to fetch home page for global settings:", e);
  }

  try {
    services = await fetchPublicServices();
  } catch (e) {
    console.warn("Failed to fetch services list for header dropdown:", e);
  }

  const LogoIcon = (Lucide as any)[homePage?.logo_icon || "Activity"] || Lucide.Activity;
  const companyName = homePage?.company_name || "Salam Homecare";

  return (
    <html lang="id" className={`${outfit.variable} ${inter.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col font-sans">
        
        {/* Soft layout backdrop decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Global Navigation Header Component */}
        <Header companyName={companyName} services={services} />

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 relative">
          {children}
        </main>

        {/* Global Footer (Image 1 footer links) */}
        <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-teal-600 flex items-center justify-center opacity-75">
                <LogoIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-outfit font-bold text-teal-800 dark:text-teal-400">{companyName}</span>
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
      </body>
    </html>
  );
}
