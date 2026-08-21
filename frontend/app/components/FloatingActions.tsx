"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, ShieldCheck } from "lucide-react";

interface FloatingActionsProps {
  whatsappNumber?: string;
  defaultMessage?: string;
}

export default function FloatingActions({
  whatsappNumber = "628983854000",
  defaultMessage = "Halo Klinik Amelia Medica, saya membutuhkan informasi dan jadwal layanan kesehatan. Mohon dibantu."
}: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    // Auto-hide WhatsApp tooltip after 8 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(defaultMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 pointer-events-none p-3 sm:p-6 flex justify-between items-end max-w-7xl mx-auto w-full">

      {/* Scroll to Top Button (Left Side) */}
      <div className="pointer-events-auto">
        <button
          onClick={scrollToTop}
          className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-teal-700 hover:border-teal-200 shadow-xl transition-all duration-300 transform flex items-center justify-center ${showScrollTop
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-90 pointer-events-none"
            }`}
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* WhatsApp Helper Floating Badge (Right Side) */}
      <div className="pointer-events-auto flex flex-col items-end gap-2 relative">

        {/* Help Tooltip */}
        {showTooltip && (
          <div className="bg-slate-900 text-white px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl shadow-xl border border-slate-800 text-xs font-bold flex flex-col gap-1 max-w-[190px] sm:max-w-[220px] animate-fade-in-up mr-1 sm:mr-2 text-right relative">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1">
              <span className="text-[9px] sm:text-[10px] text-teal-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Online Now
              </span>
              <button
                onClick={() => setShowTooltip(false)}
                className="text-slate-500 hover:text-slate-300 font-normal px-1 text-xs"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-300 text-[10px] sm:text-[11px] font-normal leading-relaxed">
              Butuh Perawat ke Rumah? Chat kami di WhatsApp!
            </p>
            {/* Arrow pointer */}
            <div className="absolute right-5 sm:right-6 -bottom-1.5 w-3 h-3 bg-slate-900 border-r border-b border-slate-800 transform rotate-45" />
          </div>
        )}

        {/* WhatsApp Icon Button */}
        <button
          onClick={openWhatsApp}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 border border-emerald-400/20 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group relative"
          title="Chat WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 group-hover:opacity-0 transition-opacity" />
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-emerald-500" />
        </button>

      </div>

    </div>
  );
}
