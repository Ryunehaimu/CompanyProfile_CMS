import { Activity, Beaker, Heart, Layers, Shield, Sparkles, Star, Stethoscope, Users, CheckCircle2, Award, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  Service,
  Doctor,
  Page,
  Article,
  Branch,
  fetchPublicServices,
  fetchPublicDoctors,
  fetchPublicPage,
  fetchPublicArticles,
  fetchPublicBranches,
  fetchPublicSettings,
} from "@/lib/api";
import { Metadata } from "next";
import ServicesSlider from "@/app/components/ServicesSlider";
import DoctorDirectoryClient from "@/app/components/DoctorDirectoryClient";
import PromoBannerCarousel from "@/app/components/PromoBannerCarousel";
import TestimonialsCarousel from "@/app/components/TestimonialsCarousel";
import InteractiveIndonesianMap from "@/app/components/InteractiveIndonesianMap";
import FloatingActions from "@/app/components/FloatingActions";
import NewsletterSubscription from "@/app/components/NewsletterSubscription";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await fetchPublicPage("home");
    return {
      title: page.meta_title || "Klinik Amelia Medica | Layanan Perawatan Kesehatan & Klinik Pratama",
      description: page.meta_description || "Klinik Amelia Medica menyediakan layanan Poli Umum, Rumah Khitan, Poli Gigi, Homecare, Perawatan Luka, Ibu & Anak, Beauty Clinic, dan Fisioterapi di Cakung, Jakarta Timur.",
    };
  } catch (error) {
    return {
      title: "Klinik Amelia Medica | Layanan Perawatan Kesehatan & Klinik Pratama",
      description: "Klinik Amelia Medica menyediakan layanan Poli Umum, Rumah Khitan, Poli Gigi, Homecare, Perawatan Luka, Ibu & Anak, Beauty Clinic, dan Fisioterapi di Cakung, Jakarta Timur.",
    };
  }
}

const FALLBACK_ARTICLES: Article[] = [
  {
    id: 1,
    title: "Panduan Merawat Orang Tua dengan NGT (Selang Makan) di Rumah",
    slug: "panduan-rawat-ngt-orang-tua",
    category: "Layanan NGT",
    published_date: "25 Juni 2026",
    read_time: "4 Min Baca",
    excerpt: "Merawat anggota keluarga yang menggunakan selang makan NGT membutuhkan ketelitian khusus. Berikut panduan langkah demi langkah menjaga higienitas dan kenyamanan.",
    image_url: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Mengenal Khitan Modern Tanpa Jarum Suntik untuk Anak Anda",
    slug: "khitan-modern-tanpa-jarum-suntik",
    category: "Khitan Homecare",
    published_date: "14 Juni 2026",
    read_time: "3 Min Baca",
    excerpt: "Teknologi khitan modern kini semakin canggih. Pahami metode klem dan laser yang minim nyeri, cepat sembuh, dan anak bisa langsung beraktivitas tanpa perban.",
    image_url: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Kapan Sebaiknya Menghubungi Perawat Homecare ke Rumah?",
    slug: "kapan-hubungi-perawat-homecare",
    category: "Tips Kesehatan",
    published_date: "05 Juni 2026",
    read_time: "5 Min Baca",
    excerpt: "Ketahui indikasi klinis kapan pasien membutuhkan pemantauan medis profesional di rumah seperti luka bedah pasca operasi, atau bantuan terapi cairan infus.",
    image_url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop"
  }
];

export default async function ClinicHomePage() {
  let services: Service[] = [];
  let doctors: Doctor[] = [];
  let heroPage: Page | null = null;
  let articles: Article[] = [];
  let branches: Branch[] = [];
  let settings: Record<string, string> = {};

  try {
    const [servicesData, doctorsData, heroData, articlesData, branchesData, settingsData] = await Promise.allSettled([
      fetchPublicServices(),
      fetchPublicDoctors(),
      fetchPublicPage("home"),
      fetchPublicArticles(),
      fetchPublicBranches(),
      fetchPublicSettings(),
    ]);

    if (servicesData.status === "fulfilled") services = servicesData.value;
    if (doctorsData.status === "fulfilled") doctors = doctorsData.value;
    if (heroData.status === "fulfilled") heroPage = heroData.value;
    if (articlesData.status === "fulfilled" && articlesData.value.length > 0) articles = articlesData.value;
    else articles = FALLBACK_ARTICLES;
    if (branchesData.status === "fulfilled") branches = branchesData.value;
    if (settingsData.status === "fulfilled") settings = settingsData.value;
  } catch (err) {
    console.warn("Failed to load dynamic data for homepage.", err);
    articles = FALLBACK_ARTICLES;
  }

  const whatsappNumber = settings["whatsapp_number"] || "628983854000";
  const defaultWaMessage = encodeURIComponent(
    settings["whatsapp_default_message"] || "Halo Klinik Amelia Medica, saya ingin berkonsultasi mengenai layanan kesehatan."
  );
  const heroBadgeText = settings["hero_badge_text"] || "Klinik Pratama & Layanan Medis Terpercaya";

  // Dynamic Lists with CMS Multi-line Parsing & Safe Fallbacks
  const aboutBenefitsList = settings["about_benefits"]
    ? settings["about_benefits"].split("\n").map(s => s.trim()).filter(Boolean)
    : [
        "Perawat Tersertifikasi Kemenkes RI",
        "Peralatan & Obat-obatan Higienis",
        "Koordinasi & Rujukan Terintegrasi",
        "Layanan Siaga Respon Cepat"
      ];

  const problemItemsList = settings["problem_items"]
    ? settings["problem_items"].split("\n").map(s => s.trim()).filter(Boolean)
    : [
        "Ingin berobat tapi tidak punya waktu ke Rumah Sakit / Klinik?",
        "Pernah dirawat di Rumah Sakit / Klinik tapi tidak nyaman?",
        "Sedang sakit dan ingin segera konsultasi?",
        "Sakit tapi sulit ke Rumah Sakit / Klinik?",
        "Sudah beli obat tapi lama sembuh?"
      ];

  const solutionItemsList = settings["solution_items"]
    ? settings["solution_items"].split("\n").map(s => s.trim()).filter(Boolean)
    : [
        "Dapatkan layanan nyaman dan terpercaya",
        "Kami menyediakan jasa layanan ke tempat Anda",
        "Tenaga kesehatan yang ahli dan profesional",
        "Fasilitas lengkap sesuai dengan kebutuhan Anda",
        "Konsultasi gratis sepuasnya pasca layanan",
        "Cepat dan sigap langsung ke tempat Anda"
      ];

  // Filter services by featured_services if set on homepage
  let displayedServices = services;
  if (heroPage?.featured_services && heroPage.featured_services.trim()) {
    const selectedServiceIds = heroPage.featured_services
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

  const heroImageUrl = settings["hero_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop";

  return (
    <div className="space-y-24 py-6">

      {/* 1. HERO HEADER SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 pb-12 max-w-6xl mx-auto px-4 md:px-6 relative animate-fade-in">
        
        {/* Left Side: Descriptive texts & action buttons */}
        <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-center">
          
          <div className="flex justify-start animate-fade-in-up">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40 uppercase tracking-wider shadow-sm">
              {heroBadgeText}
            </span>
          </div>

          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-[1.15] uppercase relative inline-block pr-8">
              {heroPage?.title || "Klinik Amelia Medica Layanan Perawatan Kesehatan & Klinik Pratama"}
              
              {/* Slanted sketch accent lines decoration */}
              <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 text-blue-500 hidden sm:inline-block">
                <svg viewBox="0 0 24 24" className="w-full h-full fill-none stroke-current" strokeWidth="3" strokeLinecap="round">
                  <line x1="5" y1="17" x2="9" y2="7" />
                  <line x1="11" y1="17" x2="15" y2="7" />
                  <line x1="17" y1="17" x2="21" y2="7" />
                </svg>
              </span>
            </h1>

            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed font-semibold max-w-xl">
              {heroPage?.content ? heroPage.content.split("\n\n")[0] : "Menghadirkan pelayanan kesehatan prima dan profesional untuk Anda dan keluarga. Didukung oleh dokter berpengalaman, perawat bersertifikasi, steril, aman, dan siap melayani kebutuhan Anda."}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${defaultWaMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#00B16A] hover:bg-[#00965a] hover:scale-[1.03] active:scale-[0.97] text-white font-black text-xs md:text-sm shadow-md hover:shadow-emerald-900/10 transition-all uppercase tracking-wider flex items-center gap-2"
            >
              <span className="w-4 h-4 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.859 0c3.161.001 6.132 1.233 8.371 3.474 2.239 2.24 3.471 5.211 3.47 8.374-.004 6.537-5.329 11.86-11.86 11.86-2.001-.001-3.97-.507-5.73-1.472L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.48-.003 9.932-4.456 9.935-9.939a9.713 9.713 0 0 0-2.846-6.946c-1.857-1.86-4.322-2.883-6.938-2.884-5.485 0-9.94 4.455-9.943 9.94-.001 1.636.43 3.232 1.25 4.646L1.8 20.893l4.847-1.739zm12.35-6.91c-.301-.15-1.782-.88-2.057-.98-.275-.1-.475-.15-.675.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.65.075-1.135-.57-1.927-.99-2.696-2.31-.2-.35.2-.325.575-1.075.075-.15.037-.282-.019-.394-.056-.113-.475-1.15-.65-1.575-.175-.425-.35-.363-.475-.363h-.4c-.15 0-.4.05-.6.275-.2.225-.775.755-.775 1.84 0 1.085.79 2.135.9 2.285.11.15 1.554 2.379 3.766 3.328 1.258.54 1.956.65 2.658.55.808-.12 1.782-.73 2.032-1.4.25-.67.25-1.24.175-1.36-.075-.125-.275-.2-.575-.35z" />
                </svg>
              </span>
              Chat on WhatsApp
            </a>
            <a
              href="#promo-banners"
              className="px-6 py-3.5 rounded-2xl border border-blue-200 dark:border-blue-900/60 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm uppercase tracking-wider flex items-center gap-2 font-bold"
            >
              <span className="w-4 h-4 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              Book Consultation
            </a>
          </div>

        </div>

        {/* Right Side: Hero Image card frame */}
        <div className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-200/50 dark:border-slate-800/50 shadow-xl bg-slate-100 dark:bg-slate-900 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <img
            src={heroImageUrl}
            alt={heroPage?.title || "Klinik Amelia Medica"}
            className="w-full h-full object-cover"
          />
        </div>

      </section>

      {/* 2. PROMOTIONAL BANNER CAROUSEL SECTION */}
      <section id="promo-banners" className="max-w-6xl mx-auto px-4 scroll-mt-24">
        <div className="text-center space-y-2 mb-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">Paket Unggulan</span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            Rekomendasi Layanan Terbaik
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <PromoBannerCarousel />
      </section>

      {/* 3. MEREKA YANG TELAH PERCAYA KAMI (SIAPA KAMI - TRUST & STATISTICS) */}
      <section className="bg-gradient-to-br from-slate-100 to-white dark:from-slate-900/90 dark:to-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-8 md:p-12 max-w-6xl mx-auto shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Image visual with premium tilt and glow */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-teal-500/10 rounded-3xl blur-2xl pointer-events-none transform -rotate-3" />
            <div className="relative border-4 border-white dark:border-slate-850 rounded-3xl overflow-hidden shadow-xl w-full max-w-[350px] aspect-[4/5] bg-slate-200 hover:rotate-1 hover:scale-[1.02] transition-transform duration-300">
              <img
                src={settings["about_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"}
                alt="Klinik Amelia Medica Nurse Care"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 dark:border-slate-800/30 shadow-lg">
                <span className="text-[9px] font-black uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  {settings["about_card_tag"] || "Homecare Visit"}
                </span>
                <p className="font-outfit font-black text-slate-800 dark:text-slate-200 text-xs mt-0.5">
                  {settings["about_card_title"] || "Pendampingan Pasien 24 Jam Non-Stop"}
                </p>
              </div>
            </div>
          </div>

          {/* Stats details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">
                {settings["about_badge"] || "Siapa Kami"}
              </span>
              <h2 className="font-outfit font-black text-3xl md:text-4xl text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase">
                {settings["about_title"] || "Mereka yang Telah Mempercayakan Kesehatannya Kepada Kami"}
              </h2>
            </div>

            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed font-semibold">
              {settings["about_description"] || "Klinik Amelia Medica adalah penyedia layanan medis profesional berkualitas tinggi yang berfokus pada kesehatan keluarga dan pendampingan pasien di rumah. Kami menghadirkan fasilitas klinik dan tenaga medis berkompeten demi kelancaran pemulihan kesehatan Anda."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                { 
                  value: settings["about_stat1_value"] || "30+", 
                  label: settings["about_stat1_label"] || "Layanan Medis", 
                  desc: settings["about_stat1_desc"] || "Program perawatan kesehatan", 
                  color: "text-teal-700 bg-teal-50 border-teal-100 dark:text-teal-300 dark:bg-teal-950/30 dark:border-teal-900/50" 
                },
                { 
                  value: settings["about_stat2_value"] || "100+", 
                  label: settings["about_stat2_label"] || "Tenaga Medis", 
                  desc: settings["about_stat2_desc"] || "Dokter & perawat profesional", 
                  color: "text-rose-700 bg-rose-50 border-rose-100 dark:text-rose-300 dark:bg-rose-950/30 dark:border-rose-900/50" 
                },
                { 
                  value: settings["about_stat3_value"] || `${branches.length || 6}+`, 
                  label: settings["about_stat3_label"] || "Cabang Wilayah", 
                  desc: settings["about_stat3_desc"] || "Kota operasional aktif", 
                  color: "text-sky-700 bg-sky-50 border-sky-100 dark:text-sky-300 dark:bg-sky-950/30 dark:border-sky-900/50" 
                }
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl border text-center space-y-2 shadow-inner hover:scale-[1.03] transition-transform duration-300 ${stat.color}`}
                >
                  <span className="font-outfit font-black text-2xl md:text-3xl tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest block">
                    {stat.label}
                  </span>
                  <p className="text-[9px] opacity-75 font-semibold">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick check benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              {aboutBenefitsList.map((b, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-350 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 3.1. GEJALA & SOLUSI SECTION (Apa anda pernah mengalami hal ini?) */}
      <section className="max-w-6xl mx-auto px-4 space-y-16">

        {/* Row 1: Apa anda pernah mengalami hal ini? */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Questions List */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <div className="w-12 h-1 bg-teal-600 rounded-full mb-4" />
              <h2 className="font-outfit font-black text-3xl md:text-4xl text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase">
                {settings["problem_title"] || "Apa anda pernah mengalami hal ini?"}
              </h2>
            </div>

            <div className="space-y-3">
              {problemItemsList.map((question, i) => (
                <div
                  key={i}
                  className="px-5 py-3 rounded-2xl bg-teal-50/70 dark:bg-teal-950/20 border border-teal-200/40 dark:border-teal-900/30 text-teal-900 dark:text-teal-200 text-xs md:text-sm font-bold flex items-center gap-3 shadow-sm hover:scale-[1.01] transition-transform duration-200"
                >
                  <div className="w-2 h-2 rounded-full bg-teal-600 dark:bg-teal-400 shrink-0" />
                  <span>{question}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Female Nurse Image (object-contain) */}
          <div className="lg:col-span-5 flex justify-center relative min-h-[350px]">
            {/* Background shape */}
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-50 to-teal-100/30 rounded-3xl -z-10 transform rotate-1" />
            <div className="w-full max-w-[320px] aspect-[4/5] flex items-end justify-center overflow-hidden">
              <img
                src={settings["problem_image"] || "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop"}
                alt="Friendly Female Nurse Greeting"
                className="w-full h-full object-contain"
                style={{ maxHeight: "380px" }}
              />
            </div>
          </div>
        </div>

        {/* Row 2: Kami punya solusinya! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          {/* Left: Two Male Medical Staff (object-contain) */}
          <div className="lg:col-span-5 flex justify-center relative min-h-[350px] order-last lg:order-first">
            {/* Background shape */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-50 to-rose-100/20 rounded-3xl -z-10 transform -rotate-1" />
            <div className="w-full max-w-[350px] aspect-[4/5] flex items-end justify-center overflow-hidden">
              <img
                src={settings["solution_image"] || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"}
                alt="Two Male Medical Specialists smiling"
                className="w-full h-full object-contain"
                style={{ maxHeight: "380px" }}
              />
            </div>
          </div>

          {/* Right: Solutions List */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <div className="w-12 h-1 bg-rose-500 rounded-full mb-4" />
              <h2 className="font-outfit font-black text-3xl md:text-4xl text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase">
                {settings["solution_title"] || "Kami punya solusinya!"}
              </h2>
            </div>

            <div className="space-y-3">
              {solutionItemsList.map((solution, i) => (
                <div
                  key={i}
                  className="px-5 py-3 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/40 dark:border-rose-900/30 text-rose-900 dark:text-rose-200 text-xs md:text-sm font-bold flex items-center gap-3 shadow-sm hover:scale-[1.01] transition-transform duration-200"
                >
                  <div className="w-2 h-2 rounded-full bg-rose-500 dark:bg-rose-400 shrink-0" />
                  <span>{solution}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${defaultWaMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 hover:scale-[1.03] active:scale-[0.97] text-white font-black text-xs md:text-sm shadow-lg hover:shadow-rose-900/15 transition-all uppercase tracking-wider font-outfit"
              >
                {settings["solution_button_text"] || "Konsultasi Sekarang"}
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* 3.2. GEJALA & SOLUSI SECTION (Tim Medis & Staff Group Photo) */}
      <section className="max-w-6xl mx-auto px-4 space-y-8 scroll-mt-24">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-655 dark:text-teal-400">
            {settings["team_banner_badge"] || "Dedikasi & Pelayanan"}
          </span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            {settings["team_banner_title"] || "Tim Medis & Staf Klinik Amelia Medica"}
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 dark:border-slate-800/80 shadow-lg bg-slate-50 dark:bg-slate-900 group">
          <img
            src={settings["team_banner_image"] || "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200"}
            alt="Klinik Amelia Medica Medical Team & Staff Group Photo"
            className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-8 md:p-12 text-left">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-[10px] font-bold text-teal-350 uppercase tracking-widest block">
                {settings["team_banner_subtitle"] || "Satu Komitmen Untuk Kesembuhan Keluarga Anda"}
              </span>
              <p className="text-white text-xs md:text-sm leading-relaxed font-semibold">
                {settings["team_banner_description"] || "Seluruh dokter spesialis, bidan, perawat berlisensi, dan staf administrasi Klinik Amelia Medica berkolaborasi secara profesional dan amanah untuk mendampingi serta melayani pemulihan kesehatan pasien."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL SERVICES SECTION (DYNAMIC Wards) */}
      <section className="space-y-10 scroll-mt-24">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="flex justify-center">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40 uppercase tracking-wider shadow-sm">
              {settings["services_section_badge"] || "Services"}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            {settings["services_section_title"] || "Our Services"}
          </h2>
          <p className="text-slate-550 dark:text-slate-400 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed">
            {settings["services_section_description"] || "Setiap pelayanan dirancang dengan kasih sayang dan profesionalisme. Temukan bagaimana tim medis homecare kami membantu pemulihan kesehatan keluarga Anda secara optimal dan nyaman di rumah."}
          </p>
        </div>

        {/* Services Slider Container */}
        <div className="max-w-6xl mx-auto px-4">
          <ServicesSlider services={displayedServices} isPublicRoute={false} />
        </div>
      </section>

      {/* 5. PATIENT TESTIMONIALS SECTION */}
      <section className="bg-slate-100/50 dark:bg-slate-900/40 border-t border-b border-slate-200/80 dark:border-slate-800/80 py-16 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">Cerita Pasien</span>
            <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
              Apa Kata Mereka Setelah Percaya Kami?
            </h2>
            <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* 7. HEALTH ARTICLES GRID */}
      <section className="space-y-10 max-w-6xl mx-auto px-4 scroll-mt-24">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">
            {settings["articles_section_badge"] || "Informasi Medis"}
          </span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            {settings["articles_section_title"] || "Artikel Kesehatan Terbaru"}
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-teal-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={article.image_url || "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-white/95 dark:bg-slate-900/95 text-teal-700 dark:text-teal-400 shadow-sm border border-slate-200/50 dark:border-slate-800/50">
                  {article.category || "Tips Kesehatan"}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    <span>{article.published_date || "Terbaru"}</span>
                    <span>•</span>
                    <span>{article.read_time || "3 Min Baca"}</span>
                  </div>
                  <h3 className="font-outfit font-black text-slate-800 dark:text-slate-100 text-sm md:text-base leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors uppercase tracking-tight">
                    {article.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100/80 dark:border-slate-800/80 flex items-center justify-between text-xs font-black text-teal-700 dark:text-teal-400 group-hover:text-teal-900 dark:group-hover:text-teal-300 transition-colors">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Articles Link Button */}
        <div className="text-center pt-2">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 text-xs font-bold transition-all shadow-sm uppercase tracking-wider"
          >
            <span>Lihat Semua Artikel Kesehatan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 9. INDONESIAN COVERAGE MAP SECTION */}
      <section className="space-y-8 max-w-6xl mx-auto px-4 scroll-mt-24 border-t border-slate-200/50 dark:border-slate-800/50 pt-16">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">Wilayah Layanan</span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            Hub Kantor Layanan Kami
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <InteractiveIndonesianMap initialBranches={branches} whatsappNumber={whatsappNumber} />
      </section>

      {/* 10. FLOATING UTILITIES */}
      <FloatingActions whatsappNumber={whatsappNumber} defaultMessage={settings["whatsapp_default_message"]} />

    </div>
  );
}
