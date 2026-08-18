"use client";

import { useEffect, useState } from "react";
import {
  SiteSetting,
  fetchAdminSettings,
  updateAdminSettingsBulk,
} from "@/lib/api";
import {
  AlertCircle,
  CheckCircle2,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Save,
  Image as ImageIcon,
  Building2,
} from "lucide-react";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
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
      setSuccessMsg("Semua logo, identitas visual, kontak, dan pengaturan situs berhasil disimpan!");
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menyimpan pengaturan situs.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-slate-700 max-w-5xl">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Pengaturan Situs, Logo &amp; Kontak
        </h1>
        <p className="text-slate-500 text-sm">
          Kelola logo klinik (header &amp; footer), nama perusahaan, hotline WhatsApp, alamat, dan konfigurasi umum website.
        </p>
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
          {/* 1. Identitas Visual & Logo Website */}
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
                  Upload file logo baru atau masukkan tautan URL. Logo ini otomatis tampil di Header Navbar, Footer, dan Panel Admin.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Logo Utama (Landscape / Horizontal) */}
              <div className="space-y-2">
                <ImageInputWithUpload
                  label="Logo Utama (Header Navbar & Banner)"
                  value={settings["site_logo"] || "/Logo-Persegi-Panjang.jpeg"}
                  onChange={(url) => handleChange("site_logo", url)}
                  folder="general"
                  placeholder="/Logo-Persegi-Panjang.jpeg"
                  helpText="Direkomendasikan format horizontal / landscape dengan rasio memanjang untuk navbar utama."
                />
              </div>

              {/* Logo Ikon (Square / Kotak) */}
              <div className="space-y-2">
                <ImageInputWithUpload
                  label="Logo Ikon (Footer, Sidebar Admin & Favicon)"
                  value={settings["site_logo_square"] || "/Logo-Persegi.jpeg"}
                  onChange={(url) => handleChange("site_logo_square", url)}
                  folder="general"
                  placeholder="/Logo-Persegi.jpeg"
                  helpText="Direkomendasikan format rasio kotak 1:1 untuk icon footer dan sidebar CMS."
                />
              </div>
            </div>

            {/* Company Name */}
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

          {/* 2. Kontak & WhatsApp */}
          <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-650 flex items-center justify-center">
                <Phone className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-outfit font-extrabold text-base text-slate-800">
                  Kontak WhatsApp &amp; Panggilan Darurat
                </h3>
                <p className="text-xs text-slate-400">
                  Nomor ini akan otomatis diterapkan ke seluruh tombol booking dan floating widget WhatsApp.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* WhatsApp Number */}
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

              {/* Emergency Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Hotline Panggilan Darurat (Tombol Header &amp; Telepon)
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

            {/* Default WhatsApp Message */}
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

          {/* 3. Identitas, Alamat & Informasi Tambahan */}
          <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-650 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-teal-600" />
              </div>
              <div>
                <h3 className="font-outfit font-extrabold text-base text-slate-800">
                  Alamat Klinik, Telepon &amp; Lokasi Maps
                </h3>
                <p className="text-xs text-slate-400">
                  Alamat resmi dan titik lokasi yang ditampilkan pada profil perusahaan dan navigasi peta.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Company Phone */}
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

              {/* Contact Email */}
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

            {/* Clinic Address */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Alamat Lengkap Klinik
              </label>
              <textarea
                value={settings["company_address"] || ""}
                onChange={(e) => handleChange("company_address", e.target.value)}
                placeholder="Jl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960"
                rows={2}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
              {/* Google Maps URL */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Tautan Google Maps
                </label>
                <input
                  type="text"
                  value={settings["google_maps_url"] || ""}
                  onChange={(e) => handleChange("google_maps_url", e.target.value)}
                  placeholder="https://maps.app.goo.gl/hUxfCRysZnQ7wtqA9"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-mono text-xs"
                />
              </div>

              {/* Hero Badge Text */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Hero Badge Tagline (Pill atas judul)
                </label>
                <input
                  type="text"
                  value={settings["hero_badge_text"] || ""}
                  onChange={(e) => handleChange("hero_badge_text", e.target.value)}
                  placeholder="e.g. Klinik Pratama & Layanan Medis Terpercaya"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex justify-end">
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
