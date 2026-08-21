"use client";

import { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { Testimonial, fetchPublicTestimonials } from "@/lib/api";

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    name: "Riza Hardian",
    role: "Keluarga Pasien Stroke",
    rating: 5,
    content: "Keluarga kami sangat terbantu dengan layanan pasang selang NGT di rumah. Perawatnya sangat sabar, telaten, dan selalu menerapkan protokol steril dengan ketat. Kami tidak perlu lagi repot bolak-balik rumah sakit.",
    badge: "Layanan NGT"
  },
  {
    id: 2,
    name: "Kiki Fermana",
    role: "Orang Tua Pasien Khitan",
    rating: 5,
    content: "Dokter khitan homecare sangat ramah dan sabar. Anak saya awalnya ketakutan, tapi dengan teknik hipnoterapi dan tanpa jarum suntik, proses khitannya berjalan lancar sambil anak asyik main game. Luar biasa!",
    badge: "Khitan Homecare"
  },
  {
    id: 3,
    name: "Babat Gilman",
    role: "Pasien Infus Booster",
    rating: 5,
    content: "Setelah pulih dari sakit, saya mencoba infus Vitamin C multivitamin di rumah. Responnya sangat cepat, perawat langsung datang 1 jam setelah booking. Tubuh terasa segar kembali dan pegal-pegal langsung hilang.",
    badge: "Vitamin Booster"
  },
  {
    id: 4,
    name: "Siti Rahmawati",
    role: "Keluarga Pasien Diabetes",
    rating: 5,
    content: "Perawatan luka gangren diabetes ibu saya ditangani dengan sangat ahli oleh perawat Klinik Amelia Medica. Dengan balutan modern dressing, luka yang awalnya parah berangsur-angsur mengecil dan membaik.",
    badge: "Wound Care"
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const data = await fetchPublicTestimonials();
        if (data && data.length > 0) {
          setTestimonials(data);
        } else {
          setTestimonials(FALLBACK_TESTIMONIALS);
        }
      } catch (error) {
        console.warn("Failed to fetch public testimonials:", error);
        setTestimonials(FALLBACK_TESTIMONIALS);
      } finally {
        setLoading(false);
      }
    }
    loadTestimonials();
  }, []);

  if (loading || testimonials.length === 0) {
    return (
      <div className="py-12 flex justify-center items-center gap-2">
        <span className="w-5 h-5 border-2 border-teal-550/20 border-t-teal-650 rounded-full animate-spin" />
        <span className="text-xs text-slate-400 font-black uppercase tracking-wider">Memuat Ulasan...</span>
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="space-y-6 md:space-y-8 max-w-5xl mx-auto text-center relative py-4 md:py-6">
      
      {/* Slider viewport */}
      <div className="relative overflow-hidden min-h-[380px] sm:min-h-[320px] md:min-h-[280px] flex items-center justify-center">
        {testimonials.map((t, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={t.id}
              className={`absolute w-full max-w-3xl px-4 sm:px-8 md:px-12 transition-all duration-700 ease-in-out flex flex-col items-center ${
                isActive 
                  ? "opacity-100 translate-x-0 scale-100 z-10" 
                  : "opacity-0 translate-x-12 scale-95 pointer-events-none -z-10"
              }`}
            >
              {/* Quote Icon */}
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-600 mb-4 sm:mb-6 shadow-sm border border-teal-100/50 dark:border-teal-900/50">
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 rotate-180 text-teal-600 dark:text-teal-400" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 sm:gap-1.5 justify-center mb-3 sm:mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400 shrink-0" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-650 dark:text-slate-300 text-sm sm:text-base md:text-xl font-medium leading-relaxed italic max-w-2xl text-center mb-6 sm:mb-8">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Profile Card */}
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-teal-650 to-teal-500 flex items-center justify-center shadow-md border-2 border-white dark:border-slate-800 text-white font-black text-xs sm:text-sm uppercase">
                  {t.name.split(" ").map((n: string) => n[0]).join("")}
                </div>
                <div className="text-left">
                  <h4 className="font-outfit font-extrabold text-slate-800 dark:text-slate-200 text-xs sm:text-sm md:text-base leading-snug">{t.name}</h4>
                  <span className="text-slate-450 dark:text-slate-400 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider block mt-0.5">{t.role}</span>
                </div>
                {t.badge && (
                  <span className="sm:ml-3 px-2.5 py-0.5 rounded-full text-[9px] font-black bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-350 uppercase tracking-widest border border-teal-200/50 dark:border-teal-900/45">
                    {t.badge}
                  </span>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Manual Controllers */}
      <div className="flex items-center justify-center gap-4 pt-2 sm:pt-4">
        <button
          onClick={handlePrev}
          className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 transition-all hover:scale-105 active:scale-95 shadow-sm"
          title="Previous Testimonial"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Indicators */}
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === i 
                  ? "w-5 h-1.5 bg-teal-600" 
                  : "w-1.5 h-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600"
              }`}
              title={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 transition-all hover:scale-105 active:scale-95 shadow-sm"
          title="Next Testimonial"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
