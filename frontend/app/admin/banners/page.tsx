"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PromoBanner,
  Service,
  fetchAdminPromoBanners,
  createAdminPromoBanner,
  updateAdminPromoBanner,
  deleteAdminPromoBanner,
  fetchAdminServices,
} from "@/lib/api";
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Megaphone,
  Plus,
  Trash2,
  Sparkles,
  Gift,
  Percent,
  Heart,
  Activity,
  Flame,
  Eye,
  HeartPulse,
  Syringe,
  ShieldCheck,
} from "lucide-react";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

const ICON_MAP: Record<string, any> = {
  Sparkles,
  Gift,
  Percent,
  Heart,
  Activity,
  Flame,
  HeartPulse,
  Syringe,
  ShieldCheck,
};

export default function AdminBannersPage() {
  const router = useRouter();
  const [banners, setBanners] = useState<PromoBanner[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSubtitle, setFormSubtitle] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formOriginalPrice, setFormOriginalPrice] = useState("");
  const [formBadge, setFormBadge] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formGradient, setFormGradient] = useState("from-teal-650 to-emerald-600");
  const [formIcon, setFormIcon] = useState("Sparkles");
  const [formButtonText, setFormButtonText] = useState("Daftar Sekarang");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formServiceId, setFormServiceId] = useState<string>("");
  const [formBenefits, setFormBenefits] = useState<string[]>([]);
  const [benefitInput, setBenefitInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadBanners();
    fetchAdminServices()
      .then((data) => setServices(Array.isArray(data) ? data : []))
      .catch(() => setServices([]));
  }, []);

  const loadBanners = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminPromoBanners();
      setBanners(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMsg("Failed to retrieve promo banners from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const handlePromoPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setFormPrice(raw ? parseInt(raw, 10).toLocaleString("id-ID") : "");
  };

  const handleOriginalPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setFormOriginalPrice(raw ? parseInt(raw, 10).toLocaleString("id-ID") : "");
  };

  const handleEdit = (banner: PromoBanner) => {
    setEditingId(banner.id);
    setFormTitle(banner.title);
    setFormSubtitle(banner.subtitle || "");
    const rawPrice = banner.price ? String(banner.price).replace(/[^0-9]/g, "") : "";
    setFormPrice(rawPrice ? parseInt(rawPrice, 10).toLocaleString("id-ID") : banner.price || "");
    const rawOrig = banner.original_price ? String(banner.original_price).replace(/[^0-9]/g, "") : "";
    setFormOriginalPrice(rawOrig ? parseInt(rawOrig, 10).toLocaleString("id-ID") : banner.original_price || "");
    setFormBadge(banner.badge || "");
    setFormDescription(banner.description || "");
    setFormGradient(banner.gradient || "from-teal-650 to-emerald-600");
    setFormIcon(banner.icon || "Sparkles");
    setFormButtonText(banner.button_text || "Daftar Sekarang");
    setFormImageUrl(banner.image_url || "");
    setFormServiceId(banner.service_id ? String(banner.service_id) : "");

    let benefitsList: string[] = [];
    if (Array.isArray(banner.benefits)) {
      benefitsList = banner.benefits;
    } else if (typeof banner.benefits === "string") {
      try {
        const parsed = JSON.parse(banner.benefits);
        if (Array.isArray(parsed)) benefitsList = parsed;
      } catch {
        benefitsList = [banner.benefits];
      }
    }
    setFormBenefits(benefitsList);
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      resetForm();
    } else {
      const isDirty =
        formTitle ||
        formSubtitle ||
        formPrice ||
        formOriginalPrice ||
        formBadge ||
        formDescription ||
        formImageUrl ||
        formBenefits.length > 0;

      if (isDirty) {
        if (confirm("Are you sure you want to cancel? All unsaved inputs will be lost.")) {
          resetForm();
        }
      } else {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormTitle("");
    setFormSubtitle("");
    setFormPrice("");
    setFormOriginalPrice("");
    setFormBadge("");
    setFormDescription("");
    setFormGradient("from-teal-650 to-emerald-600");
    setFormIcon("Sparkles");
    setFormButtonText("Daftar Sekarang");
    setFormImageUrl("");
    setFormServiceId("");
    setFormBenefits([]);
    setBenefitInput("");
  };

  const addBenefit = () => {
    if (!benefitInput.trim()) return;
    setFormBenefits([...formBenefits, benefitInput.trim()]);
    setBenefitInput("");
  };

  const removeBenefit = (index: number) => {
    setFormBenefits(formBenefits.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formPrice) {
      setErrorMsg("Title and Price are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const cleanPromoPrice = formPrice.startsWith("Rp") ? formPrice : `Rp ${formPrice}`;
    const cleanOriginalPrice = formOriginalPrice
      ? formOriginalPrice.startsWith("Rp")
        ? formOriginalPrice
        : `Rp ${formOriginalPrice}`
      : undefined;

    const payload = {
      title: formTitle,
      subtitle: formSubtitle || undefined,
      price: cleanPromoPrice,
      original_price: cleanOriginalPrice,
      badge: formBadge || undefined,
      description: formDescription || undefined,
      gradient: formGradient || "from-teal-650 to-emerald-600",
      icon: formIcon || "Sparkles",
      button_text: formButtonText || "Daftar Sekarang",
      image_url: formImageUrl || undefined,
      service_id: formServiceId ? parseInt(formServiceId, 10) : null,
      benefits: formBenefits,
    };

    try {
      if (editingId) {
        const updated = await updateAdminPromoBanner(editingId, payload);
        setSuccessMsg("Promo banner updated successfully!");
        setBanners(banners.map(b => b.id === editingId ? updated : b));
        setEditingId(null);
      } else {
        const created = await createAdminPromoBanner(payload);
        setSuccessMsg("New promo banner created successfully!");
        setBanners([created, ...banners]);
      }
      resetForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save promo banner. Verify URL syntax and fields.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this promo banner?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminPromoBanner(id);
      setSuccessMsg("Promo banner deleted successfully.");
      setBanners(banners.filter(b => b.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete promo banner.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage Promo Banners
        </h1>
        <p className="text-slate-500 text-sm">
          Create, edit, and coordinate promotional slides displayed on the homepage hero section.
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column (5 cols) */}
        <div className="lg:col-span-5 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Promo Banner" : "Create Promo Banner"}
          </h3>

          <form onSubmit={handleSave} className="space-y-4 text-sm font-semibold">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Title</label>
              <input
                type="text"
                value={formTitle}
                onChange={e => setFormTitle(e.target.value)}
                placeholder="e.g. Paket MCU Eksekutif"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Subtitle */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Subtitle</label>
              <input
                type="text"
                value={formSubtitle}
                onChange={e => setFormSubtitle(e.target.value)}
                placeholder="e.g. Sambut Hari Kemerdekaan dengan Tubuh Sehat"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Promo Price */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Harga Promo (Rp) *</label>
                <div className="relative flex items-center">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-bold text-[10px] border border-teal-200 select-none">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={formPrice}
                    onChange={handlePromoPriceChange}
                    placeholder="499.000"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-bold outline-none text-xs"
                  />
                </div>
              </div>

              {/* Original Price */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Harga Asli / Coret (Rp)</label>
                <div className="relative flex items-center">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-bold text-[10px] border border-teal-200 select-none">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={formOriginalPrice}
                    onChange={handleOriginalPriceChange}
                    placeholder="850.000"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-bold outline-none text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Badge */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Promo Badge</label>
                <input
                  type="text"
                  value={formBadge}
                  onChange={e => setFormBadge(e.target.value)}
                  placeholder="e.g. Hemat 40%"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* Button Text */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Button Text</label>
                <input
                  type="text"
                  value={formButtonText}
                  onChange={e => setFormButtonText(e.target.value)}
                  placeholder="e.g. Daftar Sekarang"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Description</label>
              <textarea
                value={formDescription}
                onChange={e => setFormDescription(e.target.value)}
                placeholder="Brief summary of what is included in the promo..."
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Promo Image with Upload (PNG, JPG, WEBP max 10MB) & URL */}
            <ImageInputWithUpload
              label="Promo Image"
              value={formImageUrl}
              onChange={(url) => setFormImageUrl(url)}
              folder="banners"
              placeholder="e.g. https://images.unsplash.com/photo-..."
              helpText="Upload file gambar (PNG, JPG, WEBP maks 10 MB) atau paste link gambar."
            />

            <div className="grid grid-cols-2 gap-3">
              {/* Gradient Styling */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Gradient Palette</label>
                <select
                  value={formGradient}
                  onChange={e => setFormGradient(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                >
                  <option value="from-teal-650 to-emerald-600">Teal to Emerald</option>
                  <option value="from-indigo-600 to-purple-650">Indigo to Purple</option>
                  <option value="from-rose-500 to-orange-500">Rose to Orange</option>
                  <option value="from-blue-600 to-cyan-600">Blue to Cyan</option>
                </select>
              </div>

              {/* Icon selector */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Badge Icon</label>
                <select
                  value={formIcon}
                  onChange={e => setFormIcon(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                >
                  <option value="Sparkles">Sparkles</option>
                  <option value="Gift">Gift Box</option>
                  <option value="Percent">Percent Badge</option>
                  <option value="Heart">Heart Icon</option>
                  <option value="Activity">Pulse Graph</option>
                  <option value="Flame">Hot Flame</option>
                  <option value="HeartPulse">Heart Pulse</option>
                  <option value="Syringe">Syringe / Booster</option>
                  <option value="ShieldCheck">Shield Verified</option>
                </select>
              </div>
            </div>

            {/* Linked Service */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Layanan Tujuan (Tombol &quot;Pelajari Detil&quot;)</label>
              <select
                value={formServiceId}
                onChange={e => setFormServiceId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              >
                <option value="">— Default (Doctor Directory) —</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} (/services/{s.slug})</option>
                ))}
              </select>
            </div>

            {/* Benefits builder */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Promo Benefits List</label>
              
              {/* Existing Benefits */}
              {formBenefits.length > 0 && (
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                  {formBenefits.map((benefit, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 hover:bg-red-50 hover:text-red-750 transition-colors border border-slate-200 rounded-lg text-[10px] font-bold">
                      {benefit}
                      <button
                        type="button"
                        onClick={() => removeBenefit(idx)}
                        className="text-slate-400 hover:text-red-600 text-xs font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Add Benefit Field */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={benefitInput}
                  onChange={e => setBenefitInput(e.target.value)}
                  placeholder="e.g. Free Dokter Konsultasi"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 outline-none text-xs"
                  onKeyDown={e => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addBenefit();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addBenefit}
                  className="px-3 py-2 bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 font-bold rounded-xl text-xs transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {editingId ? "Save Changes" : "Create Promo Banner"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all shadow-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* List Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* List Wrapper */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            {loading ? (
              <div className="p-12 flex justify-center items-center gap-2">
                <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing Promo Banners...</span>
              </div>
            ) : banners.length === 0 ? (
              <div className="p-12 text-center text-slate-450 text-sm">
                No active promotional banners configured. Set up one to display on the homepage.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {banners.map(banner => {
                  const Icon = ICON_MAP[banner.icon || ""] || Sparkles;
                  return (
                    <div key={banner.id} className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                      <div className="flex gap-4">
                        {/* Mini Gradient Preview Card */}
                        <div className={`w-20 h-20 shrink-0 rounded-xl bg-gradient-to-br ${banner.gradient || 'from-teal-600 to-emerald-600'} p-2 text-white flex flex-col justify-between shadow-sm`}>
                          <div className="flex justify-between items-center">
                            <span className="text-[7px] font-bold bg-white/20 px-1 py-0.5 rounded uppercase max-w-[50px] truncate">
                              {banner.badge || "PROMO"}
                            </span>
                            <Icon className="w-3.5 h-3.5 opacity-90" />
                          </div>
                          <div>
                            <span className="block text-[8px] font-extrabold line-clamp-1 leading-tight">{banner.title}</span>
                            <span className="block text-[6px] opacity-75">{banner.price}</span>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-1">
                          <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-650 text-[9px] font-bold border border-slate-200">
                            ID: #{banner.id}
                          </span>
                          <h4 className="font-outfit font-extrabold text-slate-800 text-sm leading-snug">
                            {banner.title}
                          </h4>
                          {banner.subtitle && (
                            <p className="text-[10px] text-slate-400 leading-normal font-semibold">
                              {banner.subtitle}
                            </p>
                          )}
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                            <span>Promo: <span className="text-teal-700 font-extrabold">{banner.price}</span></span>
                            {banner.original_price && (
                              <span className="text-slate-400 font-normal line-through">({banner.original_price})</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          onClick={() => handleEdit(banner)}
                          className="p-2 text-slate-550 hover:text-teal-750 hover:bg-teal-50 rounded-lg transition-colors border border-slate-150"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(banner.id)}
                          className="p-2 text-slate-400 hover:text-red-650 hover:bg-red-50 rounded-lg transition-colors border border-slate-150"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
