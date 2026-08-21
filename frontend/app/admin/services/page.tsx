"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Service,
  fetchAdminServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from "@/lib/api";
import {
  AlertCircle,
  Beaker,
  CheckCircle2,
  Edit3,
  Heart,
  Layers,
  Plus,
  Shield,
  Sparkles,
  Stethoscope,
  Trash2,
  MapPin,
  Clock,
  MessageSquare,
  Image as ImageIcon,
  Phone,
  FileText,
  X,
  ExternalLink,
} from "lucide-react";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

const ICON_MAP: Record<string, any> = {
  Heart: Heart,
  Beaker: Beaker,
  Shield: Shield,
  Stethoscope: Stethoscope,
  Layers: Layers,
  Sparkles: Sparkles,
};

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formIcon, setFormIcon] = useState("Stethoscope");
  const [formIsWide, setFormIsWide] = useState(false);
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formEquipments, setFormEquipments] = useState("");
  const [formPackages, setFormPackages] = useState<any[]>([]);
  const [formGalleryImages, setFormGalleryImages] = useState<string[]>([]);
  
  // New CMS Fields
  const [formServiceType, setFormServiceType] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formOperationalGuide, setFormOperationalGuide] = useState("");
  const [formBookingTitle, setFormBookingTitle] = useState("");
  const [formBookingNote, setFormBookingNote] = useState("");
  const [formBookingStatusSlot, setFormBookingStatusSlot] = useState("");
  const [formBookingEstimation, setFormBookingEstimation] = useState("");
  const [formBookingCtaText, setFormBookingCtaText] = useState("");
  const [formWhatsappNumber, setFormWhatsappNumber] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  // New package builder states
  const [pkgName, setPkgName] = useState("");
  const [pkgPrice, setPkgPrice] = useState("");
  const [pkgDesc, setPkgDesc] = useState("");
  const [pkgFeatures, setPkgFeatures] = useState("");
  const [newGalleryImage, setNewGalleryImage] = useState("");

  const handlePkgPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setPkgPrice(raw ? parseInt(raw, 10).toLocaleString("id-ID") : "");
  };

  const addPackage = () => {
    if (!pkgName || !pkgPrice) return;
    const cleanPrice = pkgPrice.startsWith("Rp") ? pkgPrice : `Rp ${pkgPrice}`;
    const newPkg = {
      name: pkgName,
      price: cleanPrice,
      description: pkgDesc,
      features: pkgFeatures.split(",").map((f) => f.trim()).filter(Boolean),
    };
    setFormPackages([...formPackages, newPkg]);
    setPkgName("");
    setPkgPrice("");
    setPkgDesc("");
    setPkgFeatures("");
  };

  const removePackage = (index: number) => {
    setFormPackages(formPackages.filter((_, i) => i !== index));
  };

  const handleAddGalleryImage = (url: string) => {
    if (!url) return;
    setFormGalleryImages([...formGalleryImages, url]);
    setNewGalleryImage("");
  };

  const removeGalleryImage = (index: number) => {
    setFormGalleryImages(formGalleryImages.filter((_, i) => i !== index));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminServices();
      setServices(data);
    } catch (err) {
      setErrorMsg("Gagal memuat katalog layanan medis.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormName(service.name);
    setFormSlug(service.slug);
    setFormDescription(service.description || "");
    setFormIcon(service.icon || "Stethoscope");
    setFormIsWide(service.is_wide === 1 || service.is_wide === true);
    setFormImageUrl(service.image_url || "");
    setFormEquipments(service.equipments || "");
    setFormPackages(service.packages || []);
    setFormGalleryImages(
      Array.isArray(service.gallery_images)
        ? service.gallery_images
        : typeof service.gallery_images === "string"
        ? JSON.parse(service.gallery_images || "[]")
        : []
    );
    setFormServiceType(service.service_type || "");
    setFormLocation(service.location || "");
    setFormOperationalGuide(service.operational_guide || "");
    setFormBookingTitle(service.booking_title || "");
    setFormBookingNote(service.booking_note || "");
    setFormBookingStatusSlot(service.booking_status_slot || "");
    setFormBookingEstimation(service.booking_estimation || "");
    setFormBookingCtaText(service.booking_cta_text || "");
    setFormWhatsappNumber(service.whatsapp_number || "");
    setErrorMsg("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      clearForm();
      setErrorMsg("");
    } else {
      const isFormEmpty =
        !formName &&
        !formSlug &&
        !formDescription &&
        !formImageUrl &&
        !formEquipments &&
        !formServiceType &&
        !formLocation &&
        !formOperationalGuide &&
        formPackages.length === 0 &&
        formGalleryImages.length === 0;

      if (isFormEmpty) {
        router.back();
      } else {
        if (confirm("Apakah Anda yakin ingin membatalkan dan mengosongkan form?")) {
          clearForm();
          setErrorMsg("");
        }
      }
    }
  };

  const clearForm = () => {
    setFormName("");
    setFormSlug("");
    setFormDescription("");
    setFormIcon("Stethoscope");
    setFormIsWide(false);
    setFormImageUrl("");
    setFormEquipments("");
    setFormPackages([]);
    setFormGalleryImages([]);
    setNewGalleryImage("");
    setFormServiceType("");
    setFormLocation("");
    setFormOperationalGuide("");
    setFormBookingTitle("");
    setFormBookingNote("");
    setFormBookingStatusSlot("");
    setFormBookingEstimation("");
    setFormBookingCtaText("");
    setFormWhatsappNumber("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) {
      setErrorMsg("Nama layanan wajib diisi.");
      return;
    }

    const autoSlug =
      formSlug ||
      formName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") ||
      `service-${Date.now()}`;

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload = {
      name: formName,
      slug: autoSlug,
      description: formDescription,
      icon: formIcon,
      is_wide: formIsWide ? 1 : 0,
      image_url: formImageUrl,
      equipments: formEquipments,
      packages: formPackages,
      gallery_images: formGalleryImages,
      service_type: formServiceType,
      location: formLocation,
      operational_guide: formOperationalGuide,
      booking_title: formBookingTitle,
      booking_note: formBookingNote,
      booking_status_slot: formBookingStatusSlot,
      booking_estimation: formBookingEstimation,
      booking_cta_text: formBookingCtaText,
      whatsapp_number: formWhatsappNumber,
    };

    try {
      if (editingId) {
        const updated = await updateAdminService(editingId, payload);
        setSuccessMsg("Layanan medis berhasil diperbarui!");
        setServices(services.map((s) => (s.id === editingId ? updated : s)));
        setEditingId(null);
      } else {
        const created = await createAdminService(payload);
        setSuccessMsg("Layanan medis baru berhasil didaftarkan!");
        setServices([created, ...services]);
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menyimpan data layanan. Pastikan slug belum digunakan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus layanan klinis ini?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminService(id);
      setSuccessMsg("Layanan berhasil dihapus.");
      setServices(services.filter((s) => s.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menghapus layanan.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Kelola Layanan Medis
        </h1>
        <p className="text-slate-500 text-sm">
          Kelola jenis layanan, lokasi utama, panduan operasional, booking WhatsApp, galeri foto, dan paket harga.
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
        {/* Left column: Services Editor Form (5 cols) */}
        <div className="lg:col-span-5 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" />
              {editingId ? "Edit Layanan Medis" : "Tambah Layanan Baru"}
            </h3>
            {editingId && (
              <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md uppercase">
                Mode Edit #{editingId}
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-sm font-semibold">
            {/* SECTION 1: INFORMASI UTAMA */}
            <div className="space-y-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 block pb-1 border-b border-teal-100">
                1. Informasi Dasar
              </span>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Nama Layanan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Pelayanan Ibu dan Anak"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                  required
                />
              </div>

              {/* Slug */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Slug URL
                </label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  placeholder="e.g. pelayanan-ibu-anak (otomatis jika kosong)"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-mono text-xs"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Singkat
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Penjelasan ringkas mengenai lingkup pelayanan medis..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>

              {/* Icon Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Ikon Layanan
                  </label>
                  <select
                    value={formIcon}
                    onChange={(e) => setFormIcon(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                  >
                    <option value="Stethoscope">Stethoscope (Umum / Medis)</option>
                    <option value="Heart">Heart (Kardiologi / Perawatan)</option>
                    <option value="Beaker">Beaker (Laboratorium / Farmasi)</option>
                    <option value="Shield">Shield (Radiologi / Proteksi)</option>
                    <option value="Sparkles">Sparkles (Estetika / Beauty)</option>
                    <option value="Layers">Layers (Spesialis / Umum)</option>
                  </select>
                </div>

                <div className="space-y-1 flex flex-col justify-end pb-1.5">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formIsWide}
                      onChange={(e) => setFormIsWide(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/30 accent-teal-700 cursor-pointer"
                    />
                    <span className="text-xs font-bold text-slate-700">
                      Card Lebar di Beranda (2 Kolom)
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* SECTION 2: PARAMETER OPERASIONAL & LOKASI (Item 1, 2, 3) */}
            <div className="space-y-4 pt-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 block pb-1 border-b border-teal-100">
                2. Parameter Operasional &amp; Lokasi
              </span>

              {/* Jenis Layanan (Item 1) */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  Jenis Layanan
                </label>
                <input
                  type="text"
                  value={formServiceType}
                  onChange={(e) => setFormServiceType(e.target.value)}
                  placeholder="e.g. Kunjungan Rumah / Rawat Jalan, Homecare 24 Jam"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
                <span className="text-[10px] text-slate-400 font-normal block">
                  Tampil pada badge informasi header detail layanan.
                </span>
              </div>

              {/* Lokasi Utama (Item 2) */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  Lokasi Utama
                </label>
                <input
                  type="text"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder="e.g. Klinik Amelia Medica Jakarta / Area Jabodetabek"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
                <span className="text-[10px] text-slate-400 font-normal block">
                  Kosongkan untuk menggunakan nama/alamat klinik default.
                </span>
              </div>

              {/* Panduan Layanan & Operasional (Item 3) */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-teal-600" />
                  Panduan Layanan &amp; Operasional
                </label>
                <textarea
                  value={formOperationalGuide}
                  onChange={(e) => setFormOperationalGuide(e.target.value)}
                  placeholder="Tuliskan panduan prosedur medis, protokol keselamatan, dan standar operasional layanan ini..."
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>

              {/* Diagnostic Equipments */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Peralatan &amp; Perlengkapan Medis (Pisahkan Koma)
                </label>
                <textarea
                  value={formEquipments}
                  onChange={(e) => setFormEquipments(e.target.value)}
                  placeholder="e.g. Timbangan Bayi Digital, Alat Ukur Cold-chain, Set Vaksin Steril"
                  rows={2}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>
            </div>

            {/* SECTION 3: KONFIGURASI JADWALKAN KUNJUNGAN / BOOKING (Item 4) */}
            <div className="space-y-4 pt-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 block pb-1 border-b border-teal-100">
                3. Widget Booking &amp; WhatsApp (Jadwalkan Kunjungan)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Widget Booking
                  </label>
                  <input
                    type="text"
                    value={formBookingTitle}
                    onChange={(e) => setFormBookingTitle(e.target.value)}
                    placeholder="e.g. Jadwalkan Kunjungan Medis"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Status Slot Layanan
                  </label>
                  <input
                    type="text"
                    value={formBookingStatusSlot}
                    onChange={(e) => setFormBookingStatusSlot(e.target.value)}
                    placeholder="e.g. Tersedia Hari Ini"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Keterangan Singkat Booking
                </label>
                <textarea
                  value={formBookingNote}
                  onChange={(e) => setFormBookingNote(e.target.value)}
                  placeholder="e.g. Tanpa antre. Klik di bawah untuk langsung terhubung ke WhatsApp dan menjadwalkan kunjungan..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs font-normal"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Estimasi Waktu Respon
                  </label>
                  <input
                    type="text"
                    value={formBookingEstimation}
                    onChange={(e) => setFormBookingEstimation(e.target.value)}
                    placeholder="e.g. Dikoordinasikan < 2 jam"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Teks Tombol WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formBookingCtaText}
                    onChange={(e) => setFormBookingCtaText(e.target.value)}
                    placeholder="e.g. Pesan Layanan via WhatsApp"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  Nomor WhatsApp Khusus Layanan (Opsional)
                </label>
                <input
                  type="text"
                  value={formWhatsappNumber}
                  onChange={(e) => setFormWhatsappNumber(e.target.value)}
                  placeholder="e.g. 628983854000 (Kosongkan jika mengikuti Pengaturan Situs)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs font-mono"
                />
              </div>
            </div>

            {/* SECTION 4: FOTO UTAMA & GALERI (Item 5) */}
            <div className="space-y-4 pt-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 block pb-1 border-b border-teal-100">
                4. Foto Cover &amp; Galeri Dokumentasi
              </span>

              {/* Department Image URL with ImageInputWithUpload */}
              <div className="space-y-2">
                <ImageInputWithUpload
                  label="Foto Utama Layanan (Cover)"
                  value={formImageUrl}
                  onChange={setFormImageUrl}
                  folder="services"
                  placeholder="Pilih file foto cover atau masukkan URL..."
                  helpText="Foto ini tampil di hero header dan kartu slider beranda."
                />
              </div>

              {/* Galeri Foto Multi-Upload (Item 5) */}
              <div className="space-y-3 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Galeri Foto / Kolase Dokumentasi ({formGalleryImages.length} Foto)
                  </label>
                  {formGalleryImages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setFormGalleryImages([])}
                      className="text-[10px] text-red-500 hover:text-red-700 font-bold"
                    >
                      Hapus Semua Foto
                    </button>
                  )}
                </div>

                {/* Existing Gallery Photos Grid */}
                {formGalleryImages.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl max-h-56 overflow-y-auto">
                    {formGalleryImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative group border border-slate-200 rounded-xl overflow-hidden h-24 bg-slate-100 shadow-2xs"
                      >
                        <img
                          src={img}
                          alt={`Gallery item ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-slate-900/70 text-white text-[9px] font-mono font-bold">
                          #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(idx)}
                          className="absolute inset-0 bg-red-600/85 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1 text-xs"
                          title="Hapus foto dari galeri"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 border border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400 font-medium">
                    Belum ada foto dalam galeri layanan ini.
                  </div>
                )}

                {/* Upload File to Gallery */}
                <div className="p-3.5 bg-teal-50/40 border border-teal-150 rounded-xl space-y-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-teal-900 uppercase tracking-wider block">
                      Opsi 1: Upload File Gambar Baru
                    </span>
                    <ImageInputWithUpload
                      label=""
                      value=""
                      onChange={(url) => {
                        if (url) handleAddGalleryImage(url);
                      }}
                      folder="services"
                      placeholder="Pilih file foto untuk ditambahkan ke galeri..."
                      helpText="File foto yang diunggah akan otomatis ditambahkan ke koleksi galeri di atas."
                    />
                  </div>

                  {/* Paste URL directly */}
                  <div className="space-y-1.5 border-t border-teal-100 pt-2.5">
                    <span className="text-[11px] font-bold text-teal-900 uppercase tracking-wider block">
                      Opsi 2: Tambah via URL Gambar
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newGalleryImage}
                        onChange={(e) => setNewGalleryImage(e.target.value)}
                        placeholder="https://images.unsplash.com/... atau URL gambar lainnya"
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs font-mono outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddGalleryImage(newGalleryImage)}
                        disabled={!newGalleryImage.trim()}
                        className="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs transition-colors shadow-xs shrink-0 flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Tambah Foto
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 5: PAKET LAYANAN */}
            <div className="space-y-4 pt-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-700 block pb-1 border-b border-teal-100">
                5. Paket Layanan &amp; Harga
              </span>

              {/* Existing Packages List */}
              {formPackages.length > 0 && (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {formPackages.map((pkg, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-850 block">
                          {pkg.name} ({pkg.price})
                        </span>
                        <p className="text-[10px] text-slate-500 line-clamp-1">
                          {pkg.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePackage(idx)}
                        className="text-red-500 hover:text-red-750 font-bold hover:bg-red-50 p-1.5 rounded-lg transition-colors shrink-0"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add New Package Builder Form Fields */}
              <div className="p-4 bg-teal-50/30 border border-teal-150 rounded-xl space-y-3 text-xs">
                <span className="font-bold text-teal-800 uppercase text-[10px] block">
                  Tambah Paket Baru
                </span>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={pkgName}
                    onChange={(e) => setPkgName(e.target.value)}
                    placeholder="Nama Paket"
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-200 focus:border-teal-500 outline-none font-semibold text-xs"
                  />
                  <div className="relative flex items-center">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-bold text-[10px] border border-teal-200 select-none">
                      Rp
                    </span>
                    <input
                      type="text"
                      value={pkgPrice}
                      onChange={handlePkgPriceChange}
                      placeholder="150.000"
                      className="w-full pl-9 pr-2.5 py-2 rounded-lg border border-slate-200 focus:border-teal-500 outline-none font-semibold text-xs"
                    />
                  </div>
                </div>

                <textarea
                  value={pkgDesc}
                  onChange={(e) => setPkgDesc(e.target.value)}
                  placeholder="Deskripsi Singkat Paket"
                  rows={2}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-200 focus:border-teal-500 outline-none text-xs leading-relaxed"
                />

                <input
                  type="text"
                  value={pkgFeatures}
                  onChange={(e) => setPkgFeatures(e.target.value)}
                  placeholder="Fitur Paket (Pisahkan koma)"
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-200 focus:border-teal-500 outline-none text-xs"
                />

                <button
                  type="button"
                  onClick={addPackage}
                  className="w-full py-2 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold rounded-lg transition-colors text-xs shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambahkan Paket ke Daftar
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-4 border-t border-slate-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm hover:scale-[1.01] active:scale-[0.99]"
              >
                {isSubmitting && (
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                {editingId ? "Simpan Perubahan Layanan" : "Daftarkan Layanan Baru"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all shadow-sm"
              >
                Batal
              </button>
            </div>
          </form>
        </div>

        {/* Right column: Current registered services list (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="font-outfit font-extrabold text-sm text-slate-800">
              Daftar Layanan Terdaftar ({services.length})
            </h3>
          </div>

          {loading ? (
            <div className="p-12 flex justify-center items-center gap-2">
              <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
                Sinkronisasi Layanan...
              </span>
            </div>
          ) : services.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              Belum ada layanan terdaftar. Buat layanan baru untuk memulai.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {services.map((service) => {
                const Icon = ICON_MAP[service.icon || ""] || Stethoscope;
                const isWide = service.is_wide === 1 || service.is_wide === true;
                const galleryCount = Array.isArray(service.gallery_images)
                  ? service.gallery_images.length
                  : typeof service.gallery_images === "string"
                  ? (JSON.parse(service.gallery_images || "[]") as string[]).length
                  : 0;

                return (
                  <div
                    key={service.id}
                    className={`p-4 hover:bg-slate-50/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      editingId === service.id ? "bg-teal-50/30 border-l-4 border-teal-600" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 relative">
                        {service.image_url ? (
                          <img
                            src={service.image_url}
                            alt={service.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-teal-600 bg-teal-50">
                            <Icon className="w-5 h-5" />
                          </div>
                        )}
                      </div>

                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-outfit text-sm font-extrabold text-slate-800">
                            {service.name}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400">
                            /{service.slug}
                          </span>
                          {isWide && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                              Wide Card
                            </span>
                          )}
                        </div>

                        <p className="text-slate-500 font-normal leading-normal text-xs line-clamp-1">
                          {service.description}
                        </p>

                        <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-400 font-medium flex-wrap">
                          {service.service_type && (
                            <span className="inline-flex items-center gap-1 text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded-md">
                              <Clock className="w-3 h-3" />
                              {service.service_type}
                            </span>
                          )}
                          {service.location && (
                            <span className="inline-flex items-center gap-1 text-slate-600 font-semibold bg-slate-100 px-2 py-0.5 rounded-md">
                              <MapPin className="w-3 h-3" />
                              {service.location}
                            </span>
                          )}
                          <span>
                            {service.packages?.length || 0} Paket
                          </span>
                          <span>•</span>
                          <span>{galleryCount} Foto Galeri</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                      <a
                        href={`/services/${service.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-slate-400 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                        title="Lihat halaman publik"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleEdit(service)}
                        className="p-2 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                        title="Edit layanan"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus layanan"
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
  );
}
