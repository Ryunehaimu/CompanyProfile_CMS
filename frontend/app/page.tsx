import { Activity, Beaker, Heart, Layers, Shield, Sparkles, Star, Stethoscope, Users, CheckCircle2, Award, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Service, Doctor, Page, fetchPublicServices, fetchPublicDoctors, fetchPublicPage } from "@/lib/api";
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
      title: page.meta_title || "Salam Homecare | Layanan Perawatan Kesehatan Premium di Rumah",
      description: page.meta_description || "Layanan homecare medis terlengkap dan terpercaya. Pasang NGT, Kateter, Infus Vitamin Booster, Khitan di Rumah, dan rawat luka diabetes oleh perawat berlisensi.",
    };
  } catch (error) {
    return {
      title: "Salam Homecare | Layanan Perawatan Kesehatan Premium di Rumah",
      description: "Layanan homecare medis terlengkap dan terpercaya. Pasang NGT, Kateter, Infus Vitamin Booster, Khitan di Rumah, dan rawat luka diabetes oleh perawat berlisensi.",
    };
  }
}

const HEALTH_ARTICLES = [
  {
    id: 1,
    title: "Panduan Merawat Orang Tua dengan NGT (Selang Makan) di Rumah",
    slug: "panduan-rawat-ngt-orang-tua",
    category: "Layanan NGT",
    date: "25 Juni 2026",
    readTime: "4 Min Baca",
    excerpt: "Merawat anggota keluarga yang menggunakan selang makan NGT membutuhkan ketelitian khusus. Berikut panduan langkah demi langkah menjaga higienitas dan kenyamanan.",
    imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Mengenal Khitan Modern Tanpa Jarum Suntik untuk Anak Anda",
    slug: "khitan-modern-tanpa-jarum-suntik",
    category: "Khitan Homecare",
    date: "14 Juni 2026",
    readTime: "3 Min Baca",
    excerpt: "Teknologi khitan modern kini semakin canggih. Pahami metode klem dan laser yang minim nyeri, cepat sembuh, dan anak bisa langsung beraktivitas tanpa perban.",
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Kapan Sebaiknya Menghubungi Perawat Homecare ke Rumah?",
    slug: "kapan-hubungi-perawat-homecare",
    category: "Tips Kesehatan",
    date: "05 Juni 2026",
    readTime: "5 Min Baca",
    excerpt: "Ketahui indikasi klinis kapan pasien membutuhkan pemantauan medis profesional di rumah seperti luka bedah pasca operasi, atau bantuan terapi cairan infus.",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop"
  }
];

export default async function ClinicHomePage() {
  let services: Service[] = [];
  let doctors: Doctor[] = [];
  let heroPage: Page | null = null;

  try {
    services = await fetchPublicServices();
    doctors = await fetchPublicDoctors();
    heroPage = await fetchPublicPage("home");
  } catch (err) {
    console.warn("Failed to load services, doctors, or hero dynamically.", err);
  }

  // Filter services and doctors based on the selected IDs on the home page CMS record (disabled to show all 8 services)
  /*
  if (heroPage) {
    if (heroPage.featured_services) {
      const allowedServiceIds = heroPage.featured_services.split(",").map(Number);
      services = services.filter(s => allowedServiceIds.includes(s.id));
    }
    if (heroPage.featured_doctors) {
      const allowedDoctorIds = heroPage.featured_doctors.split(",").map(Number);
      doctors = doctors.filter(d => allowedDoctorIds.includes(d.id));
    }
  }
  */

  return (
    <div className="space-y-24 py-6">
      
      {/* 1. HERO HEADER SECTION */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10 md:pt-16 relative">
        <div className="flex justify-center animate-fade-in-up">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-350 border border-teal-200 dark:border-teal-900/50 uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-pulse" />
            Layanan Homecare Medis Premium
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          {heroPage?.title || "Salam Homecare Layanan Perawatan Kesehatan di Rumah"}
        </h1>
        
        <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-semibold animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {heroPage?.content ? heroPage.content.split("\n\n")[0] : "Menghadirkan kenyamanan klinik langsung ke dalam rumah Anda. Didukung oleh perawat bersertifikasi, steril, aman, dan siaga 24 jam melayani kebutuhan Anda."}
        </p>

        <div className="flex justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <a
            href="https://wa.me/628123456789?text=Halo%20Salam%20Homecare%2C%20saya%20ingin%20konsultasi%20mengenai%20layanan%20kesehatan%20di%20rumah."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 hover:scale-[1.03] active:scale-[0.97] text-white font-black text-xs md:text-sm shadow-lg hover:shadow-teal-900/15 transition-all uppercase tracking-wider"
          >
            Hubungi Sekarang
          </a>
          <a
            href="#promo-banners"
            className="px-8 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-black text-xs md:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm uppercase tracking-wider"
          >
            Daftar Paket
          </a>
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

      {/* 3. MEREKA YANG TELAH PERCAYA KAMI (TRUST & STATISTICS) */}
      <section className="bg-gradient-to-br from-slate-100 to-white dark:from-slate-900/90 dark:to-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-8 md:p-12 max-w-6xl mx-auto shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Image visual with premium tilt and glow */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="absolute inset-0 bg-teal-500/10 rounded-3xl blur-2xl pointer-events-none transform -rotate-3" />
            <div className="relative border-4 border-white dark:border-slate-850 rounded-3xl overflow-hidden shadow-xl w-full max-w-[350px] aspect-[4/5] bg-slate-200 hover:rotate-1 hover:scale-[1.02] transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop" 
                alt="Salam Homecare Nurse Care"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 dark:border-slate-800/30 shadow-lg">
                <span className="text-[9px] font-black uppercase tracking-widest text-teal-600 dark:text-teal-400">Homecare Visit</span>
                <p className="font-outfit font-black text-slate-800 dark:text-slate-200 text-xs mt-0.5">Pendampingan Pasien 24 Jam Non-Stop</p>
              </div>
            </div>
          </div>

          {/* Stats details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">Siapa Kami</span>
              <h2 className="font-outfit font-black text-3xl md:text-4xl text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase">
                Mereka yang Telah Mempercayakan Kesehatannya Kepada Kami
              </h2>
            </div>
            
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed font-semibold">
              Salam Homecare adalah penyedia layanan medis profesional berkualitas tinggi yang berfokus pada pendampingan pasien di rumah. Kami menghadirkan tenaga medis berkompeten langsung ke kamar tidur Anda demi kelancaran pemulihan tanpa harus bepergian ke luar rumah.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                { value: "202.800+", label: "Pengunjung", desc: "Total kunjungan bulanan portal", color: "text-teal-700 bg-teal-50 border-teal-100 dark:text-teal-300 dark:bg-teal-950/30 dark:border-teal-900/50" },
                { value: "28.000+", label: "Pasien Homecare", desc: "Pasien terawat di rumah", color: "text-rose-700 bg-rose-50 border-rose-100 dark:text-rose-300 dark:bg-rose-950/30 dark:border-rose-900/50" },
                { value: "10.000+", label: "Pasien RS Mitra", desc: "Rujukan & integrasi klinik", color: "text-sky-700 bg-sky-50 border-sky-100 dark:text-sky-300 dark:bg-sky-950/30 dark:border-sky-900/50" }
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
              {[
                "Perawat Tersertifikasi Kemenkes RI",
                "Peralatan & Obat-obatan Higienis",
                "Koordinasi & Rujukan Terintegrasi",
                "Layanan Siaga Respon Cepat"
              ].map((b, i) => (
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
                Apa anda pernah mengalami hal ini?
              </h2>
            </div>

            <div className="space-y-3">
              {[
                "Ingin berobat tapi tidak punya waktu ke Rumah Sakit / Klinik?",
                "Pernah dirawat di Rumah Sakit / Klinik tapi tidak nyaman?",
                "Sedang sakit dan ingin segera konsultasi?",
                "Sakit tapi sulit ke Rumah Sakit / Klinik?",
                "Sudah beli obat tapi lama sembuh?"
              ].map((question, i) => (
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
                src="https://images.unsplash.com/photo-1594824813573-246434e3b96f?q=80&w=600&auto=format&fit=crop" 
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
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" 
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
                Kami punya solusinya!
              </h2>
            </div>

            <div className="space-y-3">
              {[
                "Dapatkan layanan nyaman dan terpercaya",
                "Kami menyediakan jasa layanan ke tempat Anda",
                "Tenaga kesehatan yang ahli dan profesional",
                "Fasilitas lengkap sesuai dengan kebutuhan Anda",
                "Konsultasi gratis sepuasnya pasca layanan",
                "Cepat dan sigap langsung ke tempat Anda"
              ].map((solution, i) => (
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
                href="https://wa.me/628123456789?text=Halo%20Salam%20Homecare%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20kesehatan%20di%20rumah."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 hover:scale-[1.03] active:scale-[0.97] text-white font-black text-xs md:text-sm shadow-lg hover:shadow-rose-900/15 transition-all uppercase tracking-wider font-outfit"
              >
                Konsultasi Sekarang
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* 4. CLINICAL SERVICES SECTION (DYNAMIC Wards) */}
      <section className="space-y-10 scroll-mt-24">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650 dark:text-teal-400">Spesialisasi Klinik</span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-none uppercase">
            Layanan Klinik & Rumah Sakit Kami
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        {/* Services Slider Container */}
        <div className="max-w-6xl mx-auto px-4">
          <ServicesSlider services={services} isPublicRoute={false} />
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
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650">Informasi Medis</span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 tracking-tight leading-none uppercase">
            Artikel Kesehatan Terbaru
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {HEALTH_ARTICLES.map((article) => (
            <article 
              key={article.id}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-teal-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-white/95 text-teal-700 shadow-sm border border-slate-200/50">
                  {article.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-outfit font-black text-slate-800 text-sm md:text-base leading-snug group-hover:text-teal-700 transition-colors uppercase tracking-tight">
                    {article.title}
                  </h3>
                  <p className="text-slate-500 text-xs font-semibold leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100/80 flex items-center justify-between text-xs font-black text-teal-700 group-hover:text-teal-900 transition-colors">
                  <span>Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Link
            href="/services"
            className="px-8 py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 hover:scale-[1.02] active:scale-[0.98] text-white font-black text-xs md:text-sm shadow-md hover:shadow-teal-900/10 transition-all uppercase tracking-wider"
          >
            Lihat Semua Artikel
          </Link>
        </div>
      </section>

      {/* 8. NEWSLETTER SUBSCRIPTION (Berlangganan dengan Kami) */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white p-8 md:p-12 shadow-xl border border-teal-800/40 text-center space-y-6">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-xl mx-auto space-y-3 relative z-10">
            <span className="text-[10px] font-black uppercase tracking-widest text-teal-400">Newsletter Medis</span>
            <h2 className="text-2xl md:text-3xl font-black font-outfit tracking-tight uppercase">
              Berlangganan Dengan Kami
            </h2>
            <p className="text-teal-150 text-xs md:text-sm font-semibold leading-relaxed">
              Dapatkan edukasi kesehatan mingguan, diskon layanan homecare, dan jadwal kunjungan dokter berkala langsung ke email Anda.
            </p>
          </div>

          <NewsletterSubscription />
        </div>
      </section>

      {/* 9. INDONESIAN COVERAGE MAP SECTION */}
      <section className="space-y-8 max-w-6xl mx-auto px-4 scroll-mt-24 border-t border-slate-200/50 pt-16">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-650">Wilayah Layanan</span>
          <h2 className="text-3xl font-black font-outfit text-slate-800 tracking-tight leading-none uppercase">
            Hub Kantor Layanan Kami
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto mt-2" />
        </div>

        <InteractiveIndonesianMap />
      </section>

      {/* 10. FLOATING UTILITIES */}
      <FloatingActions />

    </div>
  );
}
