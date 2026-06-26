"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Phone, Menu, X, Activity, ShieldCheck, Heart, Stethoscope, Layers, Sparkles, Beaker, HelpCircle, Sun, Moon } from "lucide-react";
import * as Lucide from "lucide-react";
import { Service } from "@/lib/api";

interface HeaderProps {
  companyName?: string;
  services?: Service[];
}

export default function Header({ companyName = "Salam Homecare", services = [] }: HeaderProps) {
  const menuServices = services && services.length > 0 ? services : [
    { name: "Poli Umum", slug: "poli-umum", icon: "Stethoscope", description: "Pemeriksaan & konsultasi medis primer" },
    { name: "Rumah Khitan", slug: "rumah-khitan", icon: "ShieldCheck", description: "Khitan modern minim nyeri anak & dewasa" },
    { name: "Poli Gigi", slug: "poli-gigi", icon: "Heart", description: "Perawatan gigi & mulut lengkap" },
    { name: "Homecare Gardenia", slug: "homecare-gardenia", icon: "HelpCircle", description: "Asuhan keperawatan intensif di rumah" },
    { name: "Perawatan Luka", slug: "perawatan-luka", icon: "Layers", description: "Perawatan luka diabetes & pasca bedah" },
    { name: "Pelayanan Ibu & Anak", slug: "pelayanan-ibu-anak", icon: "Beaker", description: "Imunisasi, pijat bayi, & pijat laktasi" },
    { name: "Beauty Clinic", slug: "beauty-clinic", icon: "Sparkles", description: "Estetika wajah & anti-aging premium" },
    { name: "Physio & Pain Clinic", slug: "physio-pain-clinic", icon: "Activity", description: "Rehabilitasi stroke, sendi & cedera" }
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Branding Logo */}
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity shrink-0">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-900/10">
            <Activity className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-outfit font-black text-xl tracking-tight text-teal-800 uppercase">{companyName}</span>
            <span className="text-[9px] block font-black text-teal-500 -mt-1 font-sans uppercase tracking-widest">Premium Homecare</span>
          </div>
        </Link>

        {/* Desktop Nav Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-black text-slate-600 dark:text-slate-300">
          <Link href="/" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
            Home
          </Link>

          {/* Layanan Kami Dropdown Trigger */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className="flex items-center gap-1 hover:text-teal-700 dark:hover:text-teal-400 transition-colors font-black"
            >
              <span>Layanan Kami</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu Panel */}
            {dropdownOpen && (
              <div
                className="absolute left-1/2 -translate-x-1/2 mt-3 w-[600px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl p-6 grid grid-cols-2 gap-4 animate-fade-in-up"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                {menuServices.map((item, idx) => {
                  const Icon = (Lucide as any)[item.icon || "Stethoscope"] || Lucide.Stethoscope;
                  return (
                    <Link
                      key={idx}
                      href={`/services/${item.slug}`}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-teal-50/50 dark:hover:bg-teal-950/20 hover:border-teal-500/10 dark:hover:border-teal-900/30 border border-transparent transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/40 group-hover:bg-teal-100 dark:group-hover:bg-teal-900/40 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 transition-colors">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-black text-slate-800 dark:text-slate-200 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors block leading-tight">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold block leading-tight">
                          {(item as any).description || (item as any).desc}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link href="/services#doctor-directory" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
            Dokter
          </Link>

          <Link href="/company-profile" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
            Klinik
          </Link>

          <Link href="/products" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
            Produk
          </Link>
        </nav>

        {/* Action Group / Phone / Mobile Trigger */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500 transition-all flex items-center justify-center shadow-sm dark:border-slate-800 dark:hover:bg-slate-800"
            title={theme === "dark" ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Emergency Call Button */}
          <a
            href="tel:628123456789"
            className="hidden sm:flex px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs transition-all hover:scale-105 active:scale-95 items-center gap-2 shadow-md shadow-red-900/10 uppercase tracking-wider"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Panggilan Darurat</span>
          </a>
          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-650 transition-all"
            title="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-6 space-y-4 animate-fade-in-up">
          <nav className="flex flex-col gap-4 text-sm font-bold text-slate-600 dark:text-slate-450">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-teal-700 dark:hover:text-teal-400 py-1 transition-colors"
            >
              Home
            </Link>

            {/* Mobile Layanan Menu Accordion */}
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block mb-1">
                Layanan Kami
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-2">
                {menuServices.map((item, idx) => (
                  <Link
                    key={idx}
                    href={`/services/${item.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="text-xs py-1.5 hover:text-teal-700 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/services#doctor-directory"
              onClick={() => setIsOpen(false)}
              className="hover:text-teal-700 dark:hover:text-teal-400 py-1 transition-colors"
            >
              Dokter
            </Link>

            <Link
              href="/company-profile"
              onClick={() => setIsOpen(false)}
              className="hover:text-teal-700 dark:hover:text-teal-400 py-1 transition-colors"
            >
              Klinik
            </Link>

            <Link
              href="/products"
              onClick={() => setIsOpen(false)}
              className="hover:text-teal-700 dark:hover:text-teal-400 py-1 transition-colors"
            >
              Produk
            </Link>
          </nav>

          {/* Phone call CTA under mobile menu */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 sm:hidden">
            <a
              href="tel:628123456789"
              className="w-full py-3 rounded-xl bg-red-650 hover:bg-red-700 text-white font-black text-xs text-center flex items-center justify-center gap-2 shadow-md uppercase tracking-wider"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Panggilan Darurat</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
