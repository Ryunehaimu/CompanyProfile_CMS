"use client";

import { useRef, useState, useEffect } from "react";
import { Service } from "@/lib/api";
import { Heart, Beaker, Shield, Stethoscope, Layers, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
          
          return (
            <div
              key={index}
              className="snap-start shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] relative h-[360px] md:h-[390px] rounded-[2rem] overflow-hidden group shadow-md border border-slate-200/50 bg-slate-100 hover:shadow-lg transition-all duration-300"
            >
              {/* Background Image */}
              <img
                src={imgUrl}
                alt={service.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent pointer-events-none" />

              {/* Bottom-left overlay details card */}
              <div className="absolute bottom-5 left-5 right-5 md:right-auto md:max-w-[85%] bg-white dark:bg-slate-950 p-5 rounded-[1.8rem] shadow-xl border border-slate-150/80 dark:border-slate-800/80 space-y-2.5 transition-transform duration-300 hover:scale-[1.01]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-outfit font-black text-slate-850 dark:text-slate-100 text-sm md:text-base leading-tight uppercase tracking-tight">
                    {service.name}
                  </h3>
                </div>

                <p className="text-slate-550 dark:text-slate-400 text-[11px] md:text-xs leading-relaxed font-semibold line-clamp-2">
                  {service.description}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors uppercase tracking-wider group/link"
                  >
                    <span>View Details</span>
                    <span className="w-5 h-5 rounded-full bg-blue-600 dark:bg-blue-550 text-white flex items-center justify-center transition-colors group-hover/link:bg-blue-800 shrink-0">
                      <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
