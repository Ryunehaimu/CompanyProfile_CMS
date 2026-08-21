"use client";

import { useRef, useState, useEffect } from "react";
import { Service } from "@/lib/api";
import { Heart, Beaker, Shield, Stethoscope, Layers, Sparkles, ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import Link from "next/link";

interface ServicesSliderProps {
  services: Service[];
  isPublicRoute?: boolean; // True on public dynamic services page, False on home page
}

const ICON_MAP: Record<string, any> = {
  Heart: Heart,
  Beaker: Beaker,
  Shield: Shield,
  Stethoscope: Stethoscope,
  Layers: Layers,
  Sparkles: Sparkles
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop";

export default function ServicesSlider({ services, isPublicRoute = false }: ServicesSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Monitor scroll position to show/hide/disable controls dynamically
  const checkScrollLimits = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScrollLimits);
      // Run once on load
      checkScrollLimits();
      // Handle screen resize
      window.addEventListener("resize", checkScrollLimits);
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", checkScrollLimits);
      }
      window.removeEventListener("resize", checkScrollLimits);
    };
  }, [services]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (el) {
      const cardWidth = el.clientWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-6 relative">
      
      {/* Dynamic Navigation Controllers placed beautifully at top right */}
      {services.length > 3 && (
        <div className="absolute -top-20 right-0 flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-655 dark:text-slate-200 transition-all shadow-sm"
            title="Slide Left"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-655 dark:text-slate-200 transition-all shadow-sm"
            title="Slide Right"
          >
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}

      {/* Hardware-Accelerated Scrollbox Container */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 select-none hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.icon || ""] || Stethoscope;
          const imgUrl = service.image_url || DEFAULT_IMAGE;
          const pkgCount = service.packages?.length || 0;
          const isWide = service.is_wide === true || service.is_wide === 1 || service.is_wide === "1";
          
          return (
            <div
              key={index}
              className={`snap-start shrink-0 relative h-[380px] md:h-[410px] rounded-[2rem] overflow-hidden group shadow-md border border-slate-200/50 bg-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                isWide
                  ? "w-full md:w-full lg:w-[calc(66.666%-8px)] ring-2 ring-teal-500/20"
                  : "w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              }`}
            >
              {/* Background Image */}
              <img
                src={imgUrl}
                alt={service.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-slate-950/45 pointer-events-none" />

              {/* Top Bar Badges */}
              <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2 flex-wrap pointer-events-none">
                <div className="flex items-center gap-2 flex-wrap">
                  {service.service_type ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 text-teal-800 dark:text-teal-300 backdrop-blur-md shadow-xs border border-white/30">
                      <Clock className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                      <span className="line-clamp-1">{service.service_type}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 text-teal-800 dark:text-teal-300 backdrop-blur-md shadow-xs border border-white/30">
                      Layanan Medis
                    </span>
                  )}

                  {isWide && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-500 text-slate-950 shadow-xs uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 fill-slate-950" />
                      Unggulan
                    </span>
                  )}
                </div>

                {pkgCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-600 text-white shadow-xs">
                    {pkgCount} Pilihan Paket
                  </span>
                )}
              </div>

              {/* Bottom Details Card */}
              {isWide ? (
                /* Wide Card (2-Column) Layout */
                <div className="relative z-10 m-3 sm:m-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md p-5 rounded-[1.6rem] shadow-xl border border-white/50 dark:border-slate-800/80 transition-transform duration-300 hover:scale-[1.005]">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-8 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-700 dark:text-teal-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-outfit font-black text-slate-850 dark:text-slate-100 text-base md:text-lg leading-tight uppercase tracking-tight truncate">
                            {service.name}
                          </h3>
                          {service.location && (
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1 truncate">
                              <MapPin className="w-3 h-3 text-teal-600 shrink-0" />
                              {service.location}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed font-normal line-clamp-2">
                        {service.description}
                      </p>
                    </div>

                    <div className="md:col-span-4 flex md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 md:border-l border-slate-200/60 dark:border-slate-800/60 pt-3 md:pt-0 md:pl-4">
                      {service.packages && service.packages.length > 0 && (
                        <div className="text-left md:text-right hidden sm:block">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 block">Mulai dari</span>
                          <span className="text-sm font-black font-outfit text-teal-700 dark:text-teal-400">
                            {service.packages[0].price}
                          </span>
                        </div>
                      )}
                      <Link
                        href={`/services/${service.slug}`}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs text-center transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-wider"
                      >
                        <span>Lihat Detail</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                /* Standard Card (1-Column) Layout */
                <div className="relative z-10 m-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md p-4 sm:p-5 rounded-[1.6rem] shadow-xl border border-white/50 dark:border-slate-800/80 space-y-2.5 transition-transform duration-300 hover:scale-[1.01]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-700 dark:text-teal-300 shrink-0">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-outfit font-black text-slate-850 dark:text-slate-100 text-sm md:text-base leading-tight uppercase tracking-tight truncate">
                        {service.name}
                      </h3>
                      {service.location && (
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1 truncate">
                          <MapPin className="w-2.5 h-2.5 text-teal-600 shrink-0" />
                          {service.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-[11px] md:text-xs leading-relaxed font-normal line-clamp-2">
                    {service.description}
                  </p>

                  <div className="pt-1 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-200 transition-colors uppercase tracking-wider group/link"
                    >
                      <span>Detail Layanan</span>
                      <span className="w-5 h-5 rounded-full bg-teal-700 dark:bg-teal-600 text-white flex items-center justify-center transition-colors group-hover/link:bg-teal-900 shrink-0">
                        <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
