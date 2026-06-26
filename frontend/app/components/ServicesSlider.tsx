"use client";

import { useRef, useState, useEffect } from "react";
import { Service } from "@/lib/api";
import { ChevronLeft, ChevronRight, Heart, Beaker, Shield, Stethoscope, Layers, Sparkles } from "lucide-react";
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
      <div className="absolute -top-16 right-0 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-600 transition-all shadow-sm"
          title="Slide Left"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
        </button>
        <button
          type="button"
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-600 transition-all shadow-sm"
          title="Slide Right"
        >
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </div>

      {/* Hardware-Accelerated Scrollbox Container */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 select-none hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.icon || ""] || Stethoscope;
          const isWide = service.is_wide === 1 || service.is_wide === true;
          return (
            <div
              key={index}
              className={`snap-start shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-teal-500/25 transition-all duration-300 flex flex-col justify-between`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100/50 flex items-center justify-center shrink-0 shadow-sm text-teal-700">
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-outfit font-extrabold text-lg text-slate-850">
                    {service.name}
                  </h3>
                  <p className="text-slate-550 text-xs md:text-sm leading-relaxed font-semibold">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Conditional Actions based on Page Routing context */}
              {isPublicRoute ? (
                <div className="pt-4 mt-4 border-t border-slate-100/70 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span>Facility Operational</span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-100 text-[10px] uppercase tracking-wider transition-all hover:scale-105"
                  >
                    More Info →
                  </Link>
                </div>
              ) : (
                <div className="pt-4 mt-4 border-t border-slate-100/70 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span>Explore Wards</span>
                  <Link 
                    href={`/services/${service.slug}`} 
                    className="inline-flex text-xs font-bold text-teal-700 hover:text-teal-900 transition-colors"
                  >
                    Learn more →
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
