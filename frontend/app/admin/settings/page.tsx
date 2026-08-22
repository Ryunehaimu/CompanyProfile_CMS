"use client";

import { useEffect, useState } from "react";
import {
  fetchAdminSettings,
  updateAdminSettingsBulk,
} from "@/lib/api";
import {
  AlertCircle,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Save,
  Image as ImageIcon,
  Building2,
  HelpCircle,
  Users,
  Newspaper,
  Layers,
  HeartHandshake,
  Plus,
  Trash2,
} from "lucide-react";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

interface PointListBuilderProps {
  label: string;
  description?: string;
  value?: string;
  defaultValue?: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  addButtonText?: string;
  accentColor?: "teal" | "rose" | "purple";
}

function PointListBuilder({
  label,
  description,
  value,
  defaultValue = [],
  onChange,
  placeholder = "Tulis poin di sini...",
  addButtonText = "+ Tambah Poin Baru",
  accentColor = "teal",
}: PointListBuilderProps) {
  const [items, setItems] = useState<string[]>(() => {
    if (value !== undefined) {
      return value === "" ? [] : value.split("\n");
    }
    return defaultValue;
  });

  useEffect(() => {
    if (value !== undefined) {
      setItems(value === "" ? [] : value.split("\n"));
    }
  }, [value]);

  const handleItemChange = (index: number, val: string) => {
    const updated = [...items];
    updated[index] = val;
    setItems(updated);
    onChange(updated.join("\n"));
  };

  const handleAddItem = () => {
    const updated = [...items, ""];
    setItems(updated);
    onChange(updated.join("\n"));
  };

  const handleRemoveItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    onChange(updated.join("\n"));
  };

  const isRose = accentColor === "rose";
  const isPurple = accentColor === "purple";
  const badgeBg = isRose
    ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
    : isPurple
    ? "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800"
    : "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800";

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider block">
          {label}
        </label>
        {description && (
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{description}</p>
        )}
      </div>

      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2 group">
            <span className={`w-6 h-6 shrink-0 rounded-lg border text-[11px] font-mono font-bold flex items-center justify-center ${badgeBg}`}>
              {index + 1}
            </span>
            <input
              type="text"
              value={item}
              onChange={(e) => handleItemChange(index, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 dark:text-slate-100 font-medium outline-none text-xs transition-all"
            />
            <button
              type="button"
              onClick={() => handleRemoveItem(index)}
              className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-xl transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800 shrink-0"
              title="Hapus poin ini"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        {items.length === 0 && (
          <div className="py-4 px-3 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-400">
            Belum ada poin terdaftar. Klik tombol di bawah untuk menambahkan.
          </div>
        )}

        <button
          type="button"
          onClick={handleAddItem}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all shadow-2xs ${badgeBg} hover:opacity-90 active:scale-[0.98]`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{addButtonText}</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<"general" | "hero_about" | "problem_solution" | "team_articles">("general");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminSettings();
      const mapped: Record<string, string> = {};
      data.forEach((item) => {
        mapped[item.key] = item.value || "";
      });
      setSettings(mapped);
    } catch (err) {
      setErrorMsg("Gagal memuat pengaturan situs dari API.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      await updateAdminSettingsBulk(settings);
      setSuccessMsg("Semua pengaturan situs dan konten beranda berhasil disimpan!");
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menyimpan pengaturan situs.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-slate-700 max-w-5xl">
      {/* Header Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Pengaturan Situs &amp; Konten Beranda
        </h1>
        <p className="text-slate-500 text-sm">
          Kelola identitas klinik, kontak WhatsApp, serta seluruh teks, foto, statistik, dan section pada halaman beranda website.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("general")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "general"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Identitas &amp; Kontak</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("hero_about")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "hero_about"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Hero &amp; Siapa Kami</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("problem_solution")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "problem_solution"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Gejala &amp; Solusi</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("team_articles")}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "team_articles"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Tim Medis &amp; Artikel</span>
        </button>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-bold flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="p-12 flex justify-center items-center gap-2 bg-white border border-slate-200 rounded-2xl">
          <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
            Memuat Pengaturan...
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* ========================================================= */}
          {/* TAB 1: IDENTITAS, LOGO & KONTAK */}
          {/* ========================================================= */}
          {activeTab === "general" && (
            <div className="space-y-6">
              {/* 1.1 Logo & Nama Perusahaan */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <ImageIcon className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Identitas Visual &amp; Logo Website
                    </h3>
                    <p className="text-xs text-slate-400">
                      Logo ini otomatis diterapkan di Header Navbar, Footer, dan Sidebar Admin.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <ImageInputWithUpload
                      label="Logo Utama (Header Navbar & Banner)"
                      value={settings["site_logo"] || "/Logo-Persegi-Panjang.jpeg"}
                      onChange={(url) => handleChange("site_logo", url)}
                      folder="general"
                      placeholder="/Logo-Persegi-Panjang.jpeg"
                      helpText="Format horizontal / landscape memanjang untuk navbar utama."
                    />
                  </div>

                  <div className="space-y-2">
                    <ImageInputWithUpload
                      label="Logo Ikon (Footer & Sidebar CMS)"
                      value={settings["site_logo_square"] || "/Logo-Persegi.jpeg"}
                      onChange={(url) => handleChange("site_logo_square", url)}
                      folder="general"
                      placeholder="/Logo-Persegi.jpeg"
                      helpText="Format rasio kotak 1:1 untuk icon footer dan sidebar."
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Nama Resmi Klinik / Perusahaan
                  </label>
                  <input
                    type="text"
                    value={settings["company_name"] || ""}
                    onChange={(e) => handleChange("company_name", e.target.value)}
                    placeholder="e.g. Klinik Amelia Medica"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              {/* 1.2 Kontak & WhatsApp */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-650 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Kontak WhatsApp &amp; Hotline Darurat
                    </h3>
                    <p className="text-xs text-slate-400">
                      Nomor ini otomatis terhubung ke seluruh tombol booking dan floating widget WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Nomor WhatsApp Utama (Format: 628xxxxxxxxxx)
                    </label>
                    <input
                      type="text"
                      value={settings["whatsapp_number"] || ""}
                      onChange={(e) => handleChange("whatsapp_number", e.target.value)}
                      placeholder="e.g. 628983854000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Hotline Panggilan Darurat (Tombol Header)
                    </label>
                    <input
                      type="text"
                      value={settings["emergency_phone"] || ""}
                      onChange={(e) => handleChange("emergency_phone", e.target.value)}
                      placeholder="e.g. 628983854000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Pesan Pembuka Default WhatsApp
                  </label>
                  <textarea
                    value={settings["whatsapp_default_message"] || ""}
                    onChange={(e) => handleChange("whatsapp_default_message", e.target.value)}
                    placeholder="Halo Klinik Amelia Medica, saya ingin berkonsultasi mengenai layanan kesehatan..."
                    rows={2}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* 1.3 Alamat & Lokasi Maps */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Alamat Klinik, Telepon &amp; Google Maps
                    </h3>
                    <p className="text-xs text-slate-400">
                      Alamat resmi dan titik lokasi yang ditampilkan pada profil dan peta.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Nomor Telepon Kantor / Klinik
                    </label>
                    <input
                      type="text"
                      value={settings["company_phone"] || ""}
                      onChange={(e) => handleChange("company_phone", e.target.value)}
                      placeholder="e.g. (021) 480 9168"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Email Resmi Klinik
                    </label>
                    <input
                      type="email"
                      value={settings["contact_email"] || ""}
                      onChange={(e) => handleChange("contact_email", e.target.value)}
                      placeholder="e.g. info@ameliamedica.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Alamat Lengkap Klinik
                  </label>
                  <textarea
                    value={settings["company_address"] || ""}
                    onChange={(e) => handleChange("company_address", e.target.value)}
                    placeholder="Jl. Raya Pulo Gebang No.Kel..."
                    rows={2}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Tautan Google Maps (Tombol Petunjuk Arah)
                    </label>
                    <input
                      type="text"
                      value={settings["google_maps_url"] || ""}
                      onChange={(e) => handleChange("google_maps_url", e.target.value)}
                      placeholder="https://maps.app.goo.gl/..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-mono text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Catatan Fasilitas Parkir / Layanan
                    </label>
                    <input
                      type="text"
                      value={settings["clinic_parking_note"] || ""}
                      onChange={(e) => handleChange("clinic_parking_note", e.target.value)}
                      placeholder="Tersedia Area Parkir Nyaman & Gratis"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Google Maps Embed Iframe URL (Peta Interaktif Halaman Profil)
                  </label>
                  <input
                    type="text"
                    value={settings["google_maps_embed_url"] || ""}
                    onChange={(e) => handleChange("google_maps_embed_url", e.target.value)}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-mono text-xs"
                  />
                  <p className="text-[11px] text-slate-400">
                    Sematkan link embed dari Google Maps (hanya bagian URL di dalam <code>src=&quot;...&quot;</code>).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: BERANDA - HERO & SIAPA KAMI */}
          {/* ========================================================= */}
          {activeTab === "hero_about" && (
            <div className="space-y-6">
              {/* 2.1 Hero Badge & Foto Hero */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-650 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Header Hero Utama (Badge Tagline &amp; Foto Hero)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Teks badge pill kecil berwarna biru di atas judul hero beranda dan foto display di samping hero.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Teks Badge Hero Tagline
                    </label>
                    <input
                      type="text"
                      value={settings["hero_badge_text"] || ""}
                      onChange={(e) => handleChange("hero_badge_text", e.target.value)}
                      placeholder="Klinik Pratama & Layanan Medis Terpercaya"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <ImageInputWithUpload
                      label="Foto Display Hero (Samping Kanan)"
                      value={settings["hero_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop"}
                      onChange={(url) => handleChange("hero_image", url)}
                      folder="general"
                      helpText="Foto profesional klinik / perawat yang tampil di samping judul hero."
                    />
                  </div>
                </div>
              </div>

              {/* 2.2 Section Siapa Kami */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <HeartHandshake className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Section Siapa Kami &amp; Statistik Kepercayaan
                    </h3>
                    <p className="text-xs text-slate-400">
                      Kelola teks, foto perawat, card melayang, 3 angka statistik, dan 4 poin keunggulan.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Badge Tagline Section
                    </label>
                    <input
                      type="text"
                      value={settings["about_badge"] || ""}
                      onChange={(e) => handleChange("about_badge", e.target.value)}
                      placeholder="Siapa Kami"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Utama Section
                    </label>
                    <input
                      type="text"
                      value={settings["about_title"] || ""}
                      onChange={(e) => handleChange("about_title", e.target.value)}
                      placeholder="Mereka yang Telah Mempercayakan Kesehatannya Kepada Kami"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Deskripsi Profil / Komitmen Klinik
                  </label>
                  <textarea
                    value={settings["about_description"] || ""}
                    onChange={(e) => handleChange("about_description", e.target.value)}
                    placeholder="Klinik Amelia Medica adalah penyedia layanan medis profesional..."
                    rows={3}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Foto & Card Melayang */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-slate-100">
                  <div className="md:col-span-1 space-y-2">
                    <ImageInputWithUpload
                      label="Foto Perawat / Klinik (Siapa Kami)"
                      value={settings["about_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"}
                      onChange={(url) => handleChange("about_image", url)}
                      folder="general"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                        Tag Card Melayang pada Foto
                      </label>
                      <input
                        type="text"
                        value={settings["about_card_tag"] || ""}
                        onChange={(e) => handleChange("about_card_tag", e.target.value)}
                        placeholder="Homecare Visit"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                        Judul Card Melayang pada Foto
                      </label>
                      <input
                        type="text"
                        value={settings["about_card_title"] || ""}
                        onChange={(e) => handleChange("about_card_title", e.target.value)}
                        placeholder="Pendampingan Pasien 24 Jam Non-Stop"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* 3 Statistik Counter */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                    3 Kotak Statistik Kepercayaan
                  </span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Stat 1 */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider block">Statistik 1 (Layanan)</span>
                      <input
                        type="text"
                        value={settings["about_stat1_value"] || ""}
                        onChange={(e) => handleChange("about_stat1_value", e.target.value)}
                        placeholder="30+"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={settings["about_stat1_label"] || ""}
                        onChange={(e) => handleChange("about_stat1_label", e.target.value)}
                        placeholder="Layanan Medis"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                      />
                      <input
                        type="text"
                        value={settings["about_stat1_desc"] || ""}
                        onChange={(e) => handleChange("about_stat1_desc", e.target.value)}
                        placeholder="Program perawatan kesehatan"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                      />
                    </div>

                    {/* Stat 2 */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">Statistik 2 (Tenaga Medis)</span>
                      <input
                        type="text"
                        value={settings["about_stat2_value"] || ""}
                        onChange={(e) => handleChange("about_stat2_value", e.target.value)}
                        placeholder="100+"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={settings["about_stat2_label"] || ""}
                        onChange={(e) => handleChange("about_stat2_label", e.target.value)}
                        placeholder="Tenaga Medis"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                      />
                      <input
                        type="text"
                        value={settings["about_stat2_desc"] || ""}
                        onChange={(e) => handleChange("about_stat2_desc", e.target.value)}
                        placeholder="Dokter & perawat profesional"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                      />
                    </div>

                    {/* Stat 3 */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block">Statistik 3 (Cabang)</span>
                      <input
                        type="text"
                        value={settings["about_stat3_value"] || ""}
                        onChange={(e) => handleChange("about_stat3_value", e.target.value)}
                        placeholder="6+"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={settings["about_stat3_label"] || ""}
                        onChange={(e) => handleChange("about_stat3_label", e.target.value)}
                        placeholder="Cabang Wilayah"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                      />
                      <input
                        type="text"
                        value={settings["about_stat3_desc"] || ""}
                        onChange={(e) => handleChange("about_stat3_desc", e.target.value)}
                        placeholder="Kota operasional aktif"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Poin Keunggulan (Checklist) */}
                <div className="pt-4 border-t border-slate-100">
                  <PointListBuilder
                    label="Daftar Poin Keunggulan Tentang Kami"
                    description="Kelola poin-poin keunggulan layanan klinik dengan tanda centang hijau."
                    value={settings["about_benefits"]}
                    defaultValue={[
                      "Perawat Tersertifikasi Kemenkes RI",
                      "Peralatan & Obat-obatan Higienis",
                      "Koordinasi & Rujukan Terintegrasi",
                      "Layanan Siaga Respon Cepat",
                    ]}
                    onChange={(val) => handleChange("about_benefits", val)}
                    placeholder="Tulis poin keunggulan..."
                    addButtonText="Tambah Poin Keunggulan"
                    accentColor="teal"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: BERANDA - GEJALA & SOLUSI */}
          {/* ========================================================= */}
          {activeTab === "problem_solution" && (
            <div className="space-y-6">
              {/* 3.1 Section Masalah / Apa anda pernah mengalami hal ini? */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <HelpCircle className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Section Masalah ("Apa anda pernah mengalami hal ini?")
                    </h3>
                    <p className="text-xs text-slate-400">
                      Daftar pertanyaan keluhan pasien yang sering dialami sebelum menghubungi layanan kesehatan.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Masalah
                  </label>
                  <input
                    type="text"
                    value={settings["problem_title"] || ""}
                    onChange={(e) => handleChange("problem_title", e.target.value)}
                    placeholder="Apa anda pernah mengalami hal ini?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-1 space-y-2">
                    <ImageInputWithUpload
                      label="Foto Perawat Perempuan (Section Masalah)"
                      value={settings["problem_image"] || "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop"}
                      onChange={(url) => handleChange("problem_image", url)}
                      folder="general"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <PointListBuilder
                      label="Daftar Pertanyaan / Keluhan Pasien"
                      description="Kelola poin-poin keluhan pasien yang ditampilkan pada baris pertama."
                      value={settings["problem_items"]}
                      defaultValue={[
                        "Ingin berobat tapi tidak punya waktu ke Rumah Sakit / Klinik?",
                        "Pernah dirawat di Rumah Sakit / Klinik tapi tidak nyaman?",
                        "Sedang sakit dan ingin segera konsultasi?",
                        "Sakit tapi sulit ke Rumah Sakit / Klinik?",
                        "Sudah beli obat tapi lama sembuh?",
                      ]}
                      onChange={(val) => handleChange("problem_items", val)}
                      placeholder="Tulis keluhan pasien..."
                      addButtonText="Tambah Pertanyaan / Keluhan"
                      accentColor="teal"
                    />
                  </div>
                </div>
              </div>

              {/* 3.2 Section Solusi / Kami punya solusinya! */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-650 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Section Solusi ("Kami punya solusinya!")
                    </h3>
                    <p className="text-xs text-slate-400">
                      Daftar poin solusi dan tombol aksi konsultasi WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Section Solusi
                    </label>
                    <input
                      type="text"
                      value={settings["solution_title"] || ""}
                      onChange={(e) => handleChange("solution_title", e.target.value)}
                      placeholder="Kami punya solusinya!"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Teks Tombol Konsultasi
                    </label>
                    <input
                      type="text"
                      value={settings["solution_button_text"] || ""}
                      onChange={(e) => handleChange("solution_button_text", e.target.value)}
                      placeholder="Konsultasi Sekarang"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-1 space-y-2">
                    <ImageInputWithUpload
                      label="Foto Tim Medis / Dokter (Section Solusi)"
                      value={settings["solution_image"] || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"}
                      onChange={(url) => handleChange("solution_image", url)}
                      folder="general"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <PointListBuilder
                      label="Daftar Poin Solusi Layanan"
                      description="Kelola poin-poin solusi keunggulan yang ditampilkan pada baris kedua."
                      value={settings["solution_items"]}
                      defaultValue={[
                        "Dapatkan layanan nyaman dan terpercaya",
                        "Kami menyediakan jasa layanan ke tempat Anda",
                        "Tenaga kesehatan yang ahli dan profesional",
                        "Fasilitas lengkap sesuai dengan kebutuhan Anda",
                        "Konsultasi gratis sepuasnya pasca layanan",
                        "Cepat dan sigap langsung ke tempat Anda",
                      ]}
                      onChange={(val) => handleChange("solution_items", val)}
                      placeholder="Tulis poin solusi..."
                      addButtonText="Tambah Poin Solusi"
                      accentColor="rose"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: BERANDA - TIM MEDIS & ARTIKEL */}
          {/* ========================================================= */}
          {activeTab === "team_articles" && (
            <div className="space-y-6">
              {/* 4.1 Banner Dedikasi Tim Medis */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <Users className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Banner Dedikasi &amp; Foto Kelompok Tim Medis
                    </h3>
                    <p className="text-xs text-slate-400">
                      Foto banner kelompok dokter, perawat, dan staf klinik di halaman beranda.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Badge Banner Tagline
                    </label>
                    <input
                      type="text"
                      value={settings["team_banner_badge"] || ""}
                      onChange={(e) => handleChange("team_banner_badge", e.target.value)}
                      placeholder="Dedikasi & Pelayanan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Banner Utama
                    </label>
                    <input
                      type="text"
                      value={settings["team_banner_title"] || ""}
                      onChange={(e) => handleChange("team_banner_title", e.target.value)}
                      placeholder="Tim Medis & Staf Klinik Amelia Medica"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Subjudul / Tagline Komitmen
                  </label>
                  <input
                    type="text"
                    value={settings["team_banner_subtitle"] || ""}
                    onChange={(e) => handleChange("team_banner_subtitle", e.target.value)}
                    placeholder="Satu Komitmen Untuk Kesembuhan Keluarga Anda"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Deskripsi Komitmen Tim Medis
                  </label>
                  <textarea
                    value={settings["team_banner_description"] || ""}
                    onChange={(e) => handleChange("team_banner_description", e.target.value)}
                    placeholder="Seluruh dokter spesialis, bidan, perawat berlisensi, dan staf administrasi..."
                    rows={3}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                  />
                </div>

                <div className="space-y-2 pt-1 border-t border-slate-100">
                  <ImageInputWithUpload
                    label="Foto Banner Kelompok Tim Medis (Landscape Besar)"
                    value={settings["team_banner_image"] || "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200"}
                    onChange={(url) => handleChange("team_banner_image", url)}
                    folder="general"
                    helpText="Direkomendasikan rasio landscape lebar (16:9 / panorama) resolusi tinggi."
                  />
                </div>
              </div>

              {/* 4.2 Section Layanan Unggulan (Our Services) */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <Layers className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Header Section Layanan Medis (Our Services)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Kelola teks badge, judul, dan deskripsi pengantar pada carousel layanan beranda.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Badge Section Layanan
                    </label>
                    <input
                      type="text"
                      value={settings["services_section_badge"] || ""}
                      onChange={(e) => handleChange("services_section_badge", e.target.value)}
                      placeholder="Services"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Section Layanan
                    </label>
                    <input
                      type="text"
                      value={settings["services_section_title"] || ""}
                      onChange={(e) => handleChange("services_section_title", e.target.value)}
                      placeholder="Our Services"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Deskripsi Pengantar Section Layanan
                  </label>
                  <textarea
                    value={settings["services_section_description"] || ""}
                    onChange={(e) => handleChange("services_section_description", e.target.value)}
                    placeholder="Setiap pelayanan dirancang dengan kasih sayang dan profesionalisme..."
                    rows={3}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* 4.3 Section Artikel Kesehatan */}
              <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                    <Newspaper className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      Header Section Artikel Kesehatan
                    </h3>
                    <p className="text-xs text-slate-400">
                      Kelola judul dan badge untuk daftar artikel kesehatan di beranda. Artikel dikelola pada menu Artikel.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Badge Section Artikel
                    </label>
                    <input
                      type="text"
                      value={settings["articles_section_badge"] || ""}
                      onChange={(e) => handleChange("articles_section_badge", e.target.value)}
                      placeholder="Informasi Medis"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Section Artikel
                    </label>
                    <input
                      type="text"
                      value={settings["articles_section_title"] || ""}
                      onChange={(e) => handleChange("articles_section_title", e.target.value)}
                      placeholder="Artikel Kesehatan Terbaru"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Save Action Button */}
          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-800 active:bg-teal-900 disabled:bg-teal-900/60 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              {saving ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>Simpan Semua Pengaturan</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
