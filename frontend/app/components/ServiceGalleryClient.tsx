"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface ServiceGalleryProps {
  images: string[];
}

export default function ServiceGalleryClient({ images }: ServiceGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const openLightbox = (index: number) => {
    setActiveIdx(index);
  };

  const closeLightbox = () => {
    setActiveIdx(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx === null) return;
    setActiveIdx((activeIdx + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx === null) return;
    setActiveIdx((activeIdx - 1 + images.length) % images.length);
  };

  // Grid styling based on image count using responsive aspect ratios with absolutely positioned children.
  const renderCollage = () => {
    const len = images.length;

    if (len === 1) {
      return (
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden group shadow-md border border-slate-200">
          <img
            src={images[0]}
            alt="Service Gallery"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            onClick={() => openLightbox(0)}
          />
          <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <div className="bg-white/90 backdrop-blur-md p-3 rounded-full text-slate-800 shadow-md">
              <Maximize2 className="w-5 h-5 animate-pulse" />
            </div>
          </div>
        </div>
      );
    }

    if (len === 2) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="relative aspect-[4/3] rounded-3xl overflow-hidden group shadow-sm border border-slate-200">
              <img
                src={img}
                alt={`Gallery detail ${idx + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                onClick={() => openLightbox(idx)}
              />
              <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <div className="bg-white/90 backdrop-blur-sm p-2.5 rounded-full text-slate-800">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (len === 3) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 relative aspect-[4/3] md:aspect-[16/10] rounded-3xl overflow-hidden group border border-slate-200 shadow-sm">
            <img
              src={images[0]}
              alt="Main Gallery"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
              onClick={() => openLightbox(0)}
            />
            <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full text-slate-800">
                <Maximize2 className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
            {images.slice(1, 3).map((img, idx) => (
              <div key={idx} className="relative aspect-[4/3] md:aspect-[16/10] rounded-3xl overflow-hidden group border border-slate-200 shadow-sm">
                <img
                  src={img}
                  alt={`Gallery ${idx + 2}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  onClick={() => openLightbox(idx + 1)}
                />
                <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-800">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 4 or more images: Mosaic Collage Layout (WOW factor!)
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Large featured left image */}
        <div className="md:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden group border border-slate-200 shadow-sm">
          <img
            src={images[0]}
            alt="Featured Gallery Detail"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            onClick={() => openLightbox(0)}
          />
          <div className="absolute inset-0 bg-slate-900/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <div className="bg-white/90 backdrop-blur-md p-3.5 rounded-full text-slate-850 shadow-md">
              <Maximize2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Right grid */}
        <div className="md:col-span-6 grid grid-cols-2 gap-4">
          {images.slice(1, 4).map((img, idx) => {
            const isLast = idx === 2;
            const remainingCount = images.length - 4;

            return (
              <div
                key={idx}
                className={`relative rounded-3xl overflow-hidden group border border-slate-200 shadow-sm ${
                  idx === 2 ? "col-span-2 aspect-[21/9]" : "col-span-1 aspect-[4/3]"
                }`}
              >
                <img
                  src={img}
                  alt={`Gallery detail ${idx + 2}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  onClick={() => openLightbox(idx + 1)}
                />
                
                {isLast && remainingCount > 0 ? (
                  <div 
                    onClick={() => openLightbox(3)}
                    className="absolute inset-0 bg-slate-900/60 hover:bg-slate-900/50 backdrop-blur-[2px] transition-all cursor-pointer flex flex-col items-center justify-center text-white"
                  >
                    <span className="text-2xl font-black font-outfit">+{remainingCount}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Lihat Semua Foto</span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-800">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-150 pb-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Galeri Foto</span>
        <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
          Dokumentasi Tindakan &amp; Fasilitas
        </h3>
        <p className="text-slate-550 text-sm">
          Melihat langsung pelayanan profesional, kebersihan fasilitas, dan kesiapan alat medis kami.
        </p>
      </div>

      {renderCollage()}

      {/* Fullscreen Lightbox Overlay */}
      {activeIdx !== null && (
        <div 
          className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 select-none animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors border border-slate-700/50 hover:scale-105 active:scale-95"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-6 p-3.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-all border border-slate-700/50 hover:scale-105 active:scale-95"
                title="Sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-6 p-3.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-all border border-slate-700/50 hover:scale-105 active:scale-95"
                title="Berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Zoomed Image Container */}
          <div 
            className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center gap-4 relative animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIdx]}
              alt={`Fullscreen Gallery view ${activeIdx + 1}`}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl border border-slate-800/80 shadow-2xl"
            />
            {/* Image counter indicator */}
            <span className="text-xs font-mono font-bold text-slate-400 tracking-wider">
              FOTO {activeIdx + 1} DARI {images.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
