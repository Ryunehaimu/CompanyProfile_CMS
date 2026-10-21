"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { PromoBanner, fetchPublicPromoBanners } from "@/lib/api";

const FALLBACK_SLIDES = [
  {
    id: 1,
    title: "PASANG SELANG MAKAN & KENCING",
    subtitle: "Layanan NGT & Kateter Homecare",
    price: "Rp 228.000",
    original_price: "Rp 350.000",
    badge: "Layanan Utama",
    description: "Pemasangan selang makan (NGT) dan selang kencing (kateter urine) oleh perawat profesional berlisensi langsung di rumah Anda. Steril, aman, dan tanpa rasa cemas.",
    benefits: ["Perawat Berlisensi & Kompeten", "Peralatan Medis Steril 100%", "Edukasi Perawatan Keluarga"],
    gradient: "from-teal-600 via-teal-700 to-emerald-800",
    icon: "HeartPulse",
    button_text: "Pesan Perawat Sekarang",
    image_url: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "KHITAN PROFESIONAL DI RUMAH",
    subtitle: "Khitan Homecare Anak & Dewasa",
    price: "Rp 1.650.000",
    original_price: "Rp 2.100.000",
    badge: "Terpopuler",
    description: "Metode khitan modern minim nyeri, tanpa jarum suntik, dan tanpa perban dengan proses penyembuhan cepat. Dilakukan oleh dokter spesialis / praktisi khitan berpengalaman.",
    benefits: ["Metode Modern (Klem/Laser)", "Gratis Kontrol Pasca Tindakan", "Paket Hadiah & Celana Khitan"],
    gradient: "from-rose-600 via-pink-700 to-rose-800",
    icon: "Sparkles",
    button_text: "Konsultasi Khitan Gratis",
    image_url: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "SUNTIK & INFUS VITAMIN BOOSTER",
    subtitle: "Peningkat Imun & Kebugaran",
    price: "Rp 150.000",
    original_price: "Rp 250.000",
    badge: "Promo Kesehatan",
    description: "Jaga kebugaran tubuh dan tingkatkan imunitas Anda dengan terapi infus Vitamin C + Multivitamin dosis tinggi. Praktis dilakukan di rumah atau kantor Anda.",
    benefits: ["Bahan Vitamin Original Medis", "Skrining Kesehatan Awal", "Kembali Bugar dalam 45 Menit"],
    gradient: "from-sky-600 via-indigo-700 to-indigo-800",
    icon: "Syringe",
    button_text: "Daftar Infus Imun",
    image_url: "https://images.unsplash.com/photo-1607619056574-7b8d304a3b24?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "PERAWATAN LUKA DIABETES & BEDAH",
    subtitle: "Perawatan Luka Kronis di Rumah",
    price: "Rp 195.000",
    badge: "Siaga Rawat",
    description: "Perawatan luka pasca operasi, luka bakar, maupun luka kronis akibat diabetes (gangren) menggunakan metode modern dressing untuk mempercepat granulasi kulit.",
    benefits: ["Perawat Tersertifikasi CWCCA", "Mengurangi Resiko Amputasi", "Balutan Luka Modern & Kedap Air"],
    gradient: "from-amber-600 via-orange-700 to-amber-800",
    icon: "ShieldCheck",
    button_text: "Pesan Kunjungan Rumah",
    image_url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop"
  }
];

export default function PromoBannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBanners() {
      try {
        const data = await fetchPublicPromoBanners();
        if (data && data.length > 0) {
          setSlides(data);
        } else {
          setSlides(FALLBACK_SLIDES);
        }
      } catch (error) {
        console.warn("Failed to fetch public promo banners:", error);
        setSlides(FALLBACK_SLIDES);
      } finally {
        setLoading(false);
      }
    }
    loadBanners();
  }, []);

  useEffect(() => {
    if (isHovered || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Swipe gesture handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      handlePrev();
    }
  };

  const handleWhatsAppRoute = (slideTitle: string) => {
    const text = encodeURIComponent(
      `Halo Klinik Amelia Medica, saya ingin melakukan pemesanan untuk layanan: *${slideTitle}*. Mohon info ketersediaan jadwal.`
    );
    window.open(`https://wa.me/628983854000?text=${text}`, "_blank");
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-3xl shadow-xl md:shadow-2xl border border-slate-200/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides Container */}
      <div
        className="flex items-stretch transition-transform duration-700 cubic-bezier(0.25, 1, 0.5, 1) min-h-[460px] md:h-[450px]"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => {
          const Icon = (Lucide as any)[slide.icon || ""] || Lucide.HeartPulse;
          const originalPrice = slide.original_price !== undefined ? slide.original_price : slide.originalPrice;
          const buttonText = slide.button_text !== undefined ? slide.button_text : (slide.buttonText || "Pesan Sekarang");
          const imageUrl = slide.image_url !== undefined ? slide.image_url : slide.imageUrl;
          const benefitsList = Array.isArray(slide.benefits) ? slide.benefits : (typeof slide.benefits === "string" ? JSON.parse(slide.benefits) : []);
          return (
            <div
              key={slide.id}
              className={`w-full min-w-full shrink-0 self-stretch min-h-full bg-gradient-to-br ${slide.gradient} text-white p-5 sm:p-8 md:p-12 pb-14 md:pb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 md:gap-8 relative overflow-hidden`}
            >
              {/* Backlight Glow Decoration */}
              <div className="absolute -top-24 -right-24 w-[350px] h-[350px] bg-white/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
              <div className="absolute -bottom-16 -left-16 w-[200px] h-[200px] bg-black/10 rounded-full blur-2xl pointer-events-none" />

              {/* Text / Details Container */}
              <div className="flex-1 flex flex-col justify-between space-y-3 sm:space-y-4 md:space-y-6 text-left z-10 w-full">
                <div className="space-y-3 sm:space-y-4">
                  {/* Badges & Mobile Price Highlight */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] md:text-xs font-black bg-white/20 text-white uppercase tracking-wider backdrop-blur-md border border-white/15">
                        {slide.badge}
                      </span>
                      <div className="flex items-center gap-1 text-teal-200 text-[11px] md:text-xs font-bold bg-teal-950/20 px-2.5 py-1 rounded-full border border-teal-500/10">
                        <Lucide.ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
                        <span>Layanan Terverifikasi</span>
                      </div>
                    </div>

                    {/* Mobile-only compact price badge */}
                    <div className="md:hidden flex items-center gap-1.5 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                      <span className="text-[10px] text-teal-100 font-bold">Mulai</span>
                      <span className="text-xs font-black text-white font-outfit">{slide.price}</span>
                    </div>
                  </div>

                  <div className="space-y-1 md:space-y-2">
                    <h3 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-black font-outfit tracking-tight leading-tight uppercase drop-shadow-sm">
                      {slide.title}
                    </h3>
                    <p className="text-teal-100 font-semibold text-xs sm:text-sm md:text-base tracking-wide font-outfit">
                      {slide.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-100/90 text-xs md:text-sm leading-relaxed max-w-xl font-normal">
                    {slide.description}
                  </p>

                  {/* Benefits List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 pb-1 md:pb-2">
                    {benefitsList.map((benefit: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] sm:text-xs text-white/95 font-semibold">
                        <Lucide.CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300 shrink-0 shadow-sm" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center flex-wrap gap-2.5 sm:gap-4 pt-3 md:pt-3">
                  <button
                    onClick={() => handleWhatsAppRoute(slide.title)}
                    className="flex-1 sm:flex-none text-center px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-xl bg-white dark:bg-white hover:bg-slate-100 dark:hover:bg-slate-100 text-teal-950 dark:text-teal-950 font-black text-xs md:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all shadow-lg hover:shadow-xl hover:shadow-teal-900/15"
                  >
                    {buttonText}
                  </button>
                  <Link
                    href={slide.service?.slug ? `/services/${slide.service.slug}` : "#doctor-directory"}
                    className="flex-1 sm:flex-none text-center px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-teal-900/40 dark:bg-teal-900/40 hover:bg-teal-950/40 dark:hover:bg-teal-950/40 border border-white/20 text-white dark:text-white font-bold text-xs md:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    Pelajari Detil
                  </Link>
                </div>
              </div>

              {/* Price Tag & Image Display Container (Desktop & Tablet) */}
              <div className="hidden md:flex z-10 bg-white/10 backdrop-blur-lg border border-white/25 rounded-3xl p-4 flex-col justify-between items-center text-center w-[280px] lg:w-[320px] shrink-0 shadow-xl hover:scale-[1.02] transition-transform duration-300">

                {/* Treatment/Procedure Image */}
                <div className="relative w-full h-[140px] lg:h-[150px] rounded-2xl overflow-hidden mb-3 border border-white/10 shadow-inner">
                  <img
                    src={imageUrl}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  <div className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10 text-white shadow-sm">
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                  </div>
                </div>

                <div className="space-y-2.5 w-full">
                  <span className="text-[10px] font-bold text-teal-100 uppercase tracking-widest block">
                    Mulai Dari
                  </span>

                  <div className="space-y-0.5">
                    {originalPrice && (
                      <span className="text-[10px] md:text-xs line-through text-slate-200/70 font-bold block">
                        {originalPrice}
                      </span>
                    )}
                    <span className="text-xl md:text-2xl lg:text-3xl font-black font-outfit text-white tracking-tight drop-shadow-sm block">
                      {slide.price}
                    </span>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-[9px] font-black text-emerald-300 border border-emerald-400/20 inline-block uppercase tracking-wider">
                    Harga Nett / Kunjungan
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Arrow Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/10 hover:bg-black/35 hover:scale-105 border border-white/10 text-white backdrop-blur-md transition-all z-20 shrink-0 hidden md:flex"
        title="Previous Slide"
      >
        <Lucide.ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/10 hover:bg-black/35 hover:scale-105 border border-white/10 text-white backdrop-blur-md transition-all z-20 shrink-0 hidden md:flex"
        title="Next Slide"
      >
        <Lucide.ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dot Indicators */}
      <div className="absolute bottom-3.5 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`transition-all duration-300 rounded-full ${currentSlide === i
              ? "w-5 md:w-6 h-1.5 md:h-2 bg-white"
              : "w-2 md:w-2.5 h-2 md:h-2.5 bg-white/40 hover:bg-white/60"
              }`}
            title={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
