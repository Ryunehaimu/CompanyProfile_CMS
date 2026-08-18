"use client";

import { useState, useEffect } from "react";
import { MapPin, Phone, Clock, Users, ArrowRight, ShieldCheck } from "lucide-react";
import { Branch, fetchPublicBranches } from "@/lib/api";

const DEFAULT_BRANCHES: Branch[] = [
  {
    id: 1,
    city_id: "medan",
    name: "Hub Medan",
    island: "Sumatera",
    address: "Jl. Lapangan Golf No. 12, Padang Bulan, Medan",
    phone: "+62 (61) 456-7890",
    hours: "Layanan Pengiriman Perawat 24/7",
    active_staff: 38,
    coord_x: 18,
    coord_y: 28,
  },
  {
    id: 2,
    city_id: "jakarta",
    name: "Klinik Amelia Medica (Cakung)",
    island: "Jawa",
    address: "Jl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960",
    phone: "(021) 480 9168",
    hours: "08:00 - 21:00 (Layanan Klinik & Siaga Medis)",
    active_staff: 65,
    coord_x: 32,
    coord_y: 68,
  },
  {
    id: 3,
    city_id: "bandung",
    name: "Hub Bandung",
    island: "Jawa",
    address: "Jl. Dago Elos No. 84, Coblong, Bandung",
    phone: "+62 (22) 203-1590",
    hours: "06:00 - 22:00 (Kunjungan Rumah)",
    active_staff: 54,
    coord_x: 38,
    coord_y: 72,
  },
  {
    id: 4,
    city_id: "surabaya",
    name: "Bangsal Surabaya",
    island: "Jawa",
    address: "Jl. Raya Darmo No. 45, Tegalsari, Surabaya",
    phone: "+62 (31) 567-8901",
    hours: "Layanan Gawat Darurat 24/7",
    active_staff: 82,
    coord_x: 52,
    coord_y: 74,
  },
  {
    id: 5,
    city_id: "bali",
    name: "Hub Denpasar",
    island: "Bali & Nusa Tenggara",
    address: "Jl. Sunset Road No. 101, Seminyak, Badung, Bali",
    phone: "+62 (361) 847-5920",
    hours: "07:00 - 23:00 (Turis & Residen)",
    active_staff: 29,
    coord_x: 59,
    coord_y: 78,
  },
  {
    id: 6,
    city_id: "makassar",
    name: "Hub Makassar",
    island: "Sulawesi",
    address: "Jl. AP Pettarani No. 18, Rappocini, Makassar",
    phone: "+62 (411) 894-2300",
    hours: "Layanan Keperawatan Rumah 24/7",
    active_staff: 41,
    coord_x: 68,
    coord_y: 50,
  }
];

interface Props {
  initialBranches?: Branch[];
  whatsappNumber?: string;
}

export default function InteractiveIndonesianMap({ initialBranches, whatsappNumber = "628983854000" }: Props) {
  const [branches, setBranches] = useState<Branch[]>(initialBranches && initialBranches.length > 0 ? initialBranches : DEFAULT_BRANCHES);
  const [selectedCityId, setSelectedCityId] = useState<string>("jakarta");

  useEffect(() => {
    if (!initialBranches || initialBranches.length === 0) {
      fetchPublicBranches()
        .then(data => {
          if (data && data.length > 0) {
            setBranches(data);
          }
        })
        .catch(() => {});
    }
  }, [initialBranches]);

  const activeCity = branches.find(c => c.city_id === selectedCityId) || branches[0] || DEFAULT_BRANCHES[1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto py-4">

      {/* Left Column: Stylized Interactive Map Panel */}
      <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl relative min-h-[400px] overflow-hidden text-white group">

        {/* Abstract background grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Glowing backdrop meshes */}
        <div className="absolute top-1/4 left-1/4 w-[250px] h-[250px] bg-teal-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[200px] h-[200px] bg-rose-500/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Map Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block">Peta Wilayah Layanan</span>
            <h3 className="font-outfit font-extrabold text-xl text-white">Layanan Siaga Nasional</h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-300 bg-teal-950/40 border border-teal-800 px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Berlisensi Resmi Kemenkes</span>
          </div>
        </div>

        {/* Vector SVG Indonesian Archipelago Map */}
        <div className="relative w-full h-[280px] md:h-[350px] my-6 flex items-center justify-center select-none z-10">

          <svg
            viewBox="0 0 1000 450"
            className="w-full h-full opacity-85 hover:opacity-95 transition-opacity"
            style={{ filter: "drop-shadow(0px 8px 24px rgba(0,0,0,0.4))" }}
          >
            {/* Sumatra Island Path */}
            <path
              d="M100 130 L120 110 L160 100 L210 140 L230 180 L250 240 L280 260 L260 280 L220 280 L180 230 L140 180 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2"
              className="hover:fill-teal-950/40 transition-colors duration-300 cursor-pointer"
            />

            {/* Java Island Path */}
            <path
              d="M270 300 L350 310 L450 315 L500 320 L530 320 L540 330 L520 335 L420 330 L340 320 L270 310 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2"
              className="hover:fill-teal-950/40 transition-colors duration-300 cursor-pointer"
            />

            {/* Kalimantan Island Path */}
            <path
              d="M310 160 L360 110 L420 100 L470 120 L480 170 L480 210 L450 240 L370 240 L330 210 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2"
              className="hover:fill-teal-950/40 transition-colors duration-300 cursor-pointer"
            />

            {/* Sulawesi Island Path */}
            <path
              d="M510 170 L550 170 L580 130 L600 130 L600 170 L570 190 L580 220 L610 230 L590 245 L555 240 L535 220 L505 210 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2"
              className="hover:fill-teal-950/40 transition-colors duration-300 cursor-pointer"
            />

            {/* Bali & Lombok Island Path */}
            <path
              d="M550 332 L570 334 L590 335 L585 340 L560 338 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="1.5"
            />

            {/* Papua Island Path */}
            <path
              d="M750 200 L790 190 L850 200 L880 230 L880 270 L830 280 L790 270 L770 240 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2"
              className="hover:fill-teal-950/40 transition-colors duration-300 cursor-pointer"
            />
          </svg>

          {/* Glowing Markers */}
          {branches.map((city) => {
            const isSelected = city.city_id === selectedCityId;
            return (
              <button
                key={city.city_id || city.id}
                onClick={() => setSelectedCityId(city.city_id)}
                className="absolute flex items-center justify-center -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform duration-300 focus:outline-none cursor-pointer"
                style={{ left: `${city.coord_x}%`, top: `${city.coord_y}%` }}
                title={city.name}
              >
                {/* Ping rings */}
                <span className={`absolute inline-flex h-7 w-7 rounded-full opacity-65 ${isSelected ? "animate-ping bg-teal-400" : "bg-teal-500/20"
                  }`} />
                {/* Secondary ring */}
                {isSelected && (
                  <span className="absolute inline-flex h-10 w-10 rounded-full opacity-20 bg-teal-400 animate-pulse" />
                )}
                {/* Central pin point */}
                <div className={`relative h-3 w-3 rounded-full border border-white shadow-sm ${isSelected
                  ? "bg-teal-300 scale-125 shadow-teal-400/50"
                  : "bg-teal-600 hover:bg-teal-400"
                  }`} />
              </button>
            );
          })}
        </div>

        {/* Dynamic Tooltip inside the map panel */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
          <span>* Klik penunjuk lingkaran untuk mengganti lokasi aktif</span>
          <span className="font-semibold text-teal-400">Total {branches.length} Hubs Operasional</span>
        </div>

      </div>

      {/* Right Column: Selected City Details card */}
      <div className="lg:col-span-4 p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-lg flex flex-col justify-between space-y-6">

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-700 dark:text-teal-300 shadow-inner">
              <MapPin className="w-6 h-6 animate-bounce" />
            </div>
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tracking-wider">
              {activeCity.island}
            </span>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-outfit font-black text-2xl text-slate-800 dark:text-slate-100 leading-tight">
              {activeCity.name}
            </h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold leading-relaxed">
              {activeCity.address}
            </p>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-b border-slate-100 dark:border-slate-800 py-2.5 space-y-2.5 text-xs font-bold text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Telepon Hub
              </span>
              <a href={`tel:${activeCity.phone.replace(/[^0-9+]/g, '')}`} className="text-teal-700 dark:text-teal-400 hover:underline">
                {activeCity.phone}
              </a>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Jam Operasional
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-semibold">{activeCity.hours}</span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Tim Medis Siaga
              </span>
              <span className="text-emerald-700 dark:text-emerald-300 font-extrabold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                {activeCity.active_staff} Perawat Aktif
              </span>
            </div>
          </div>
        </div>

        {/* Contact Action */}
        <button
          onClick={() => {
            const text = encodeURIComponent(
              `Halo Klinik Amelia Medica Hub *${activeCity.name}*, saya ingin memesan layanan medis / kunjungan.`
            );
            window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
          }}
          className="w-full py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-md"
        >
          Hubungi Hub Ini
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
}
