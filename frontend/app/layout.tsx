import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Phone, Sparkles } from "lucide-react";
import * as Lucide from "lucide-react";
import { fetchPublicNavigations, fetchPublicPage } from "@/lib/api";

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
  title: "HealthLine Pro | Clinic & Online Pharmacy Portal",
  description: "Providing state-of-the-art clinical clarity, online prescription order routes, and board-certified doctors schedules.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let navigations = [];
  let homePage = null;

  try {
    navigations = await fetchPublicNavigations();
  } catch (e) {
    navigations = [
      { id: 1, label: "Clinic", url: "/company-profile" },
      { id: 2, label: "Pharmacy", url: "/products" },
      { id: 3, label: "Doctors", url: "/services" }
    ];
  }

  try {
    homePage = await fetchPublicPage("home");
  } catch (e) {
    console.warn("Failed to fetch home page for global settings:", e);
  }

  const LogoIcon = (Lucide as any)[homePage?.logo_icon || "Activity"] || Lucide.Activity;
  const companyName = homePage?.company_name || "HealthLine Pro";

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col font-sans">
        
        {/* Soft layout backdrop decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Global Medical Navigation Header */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-all duration-300">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            
            {/* Branding Logo */}
            <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-md">
                <LogoIcon className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <span className="font-outfit font-extrabold text-xl tracking-tight text-teal-800">{companyName}</span>
                <span className="text-[9px] block font-mono text-teal-600 -mt-1 font-bold uppercase tracking-wider">Pharmacy & Clinic</span>
              </div>
            </Link>

            {/* Nav Menu (Image 1 header references - DYNAMIC!) */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
              {navigations.map((nav: any) => (
                <Link
                  key={nav.id}
                  href={nav.url}
                  className="hover:text-teal-700 transition-colors"
                >
                  {nav.label}
                </Link>
              ))}
            </nav>


            {/* Action Group: Emergency Call */}
            <div className="flex items-center gap-4">
              {/* Emergency Call Action Red Button */}
              <a 
                href="tel:911" 
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-colors flex items-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">Emergency Call</span>
              </a>
            </div>

          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 relative">
          {children}
        </main>

        {/* Global Footer (Image 1 footer links) */}
        <footer className="w-full border-t border-slate-200 bg-white py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-teal-600 flex items-center justify-center opacity-75">
                <LogoIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-outfit font-bold text-teal-800">{companyName}</span>
            </div>
            
            {/* Clinical footer links */}
            <nav className="flex flex-wrap gap-6 font-medium text-slate-500 text-xs">
              <Link href="/company-profile" className="hover:text-teal-700">Locations</Link>
              <Link href="/services" className="hover:text-teal-700">Clinical Hours</Link>
              <Link href="#" className="hover:text-teal-700">Privacy Policy</Link>
              <Link href="#" className="hover:text-teal-700">Terms of Service</Link>
              <Link href="#" className="hover:text-teal-700">Patient Rights</Link>
            </nav>

            <p className="text-xs">&copy; {new Date().getFullYear()} HealthLine Medical Group. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
