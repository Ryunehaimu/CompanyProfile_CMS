"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Page,
  updateAdminPage,
  createAdminPage,
  Service,
  Doctor,
  fetchAdminServices,
  fetchAdminDoctors,
  fetchAdminSettings,
  updateAdminSettingsBulk,
} from "@/lib/api";
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Save,
  Sparkles,
  HeartHandshake,
  HelpCircle,
  Users,
  Newspaper,
  Layers,
  Building2,
  CheckSquare,
  Square,
  ChevronRight,
  ImageIcon,
  MapPin,
  Clock,
  Phone,
  Mail,
  Award,
  ExternalLink,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

interface PageFormData {
  title: string;
  slug: string;
  content: string;
  meta_title: string;
  meta_description: string;
  company_name?: string;
  logo_icon?: string;
}

interface PageFormProps {
  initialPage?: Page;
}

export default function PageForm({ initialPage }: PageFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const isHomePage = initialPage?.slug === "home";
  const isCompanyProfile = initialPage?.slug === "company-profile";

  // Tab state for Home page configuration
  const [homeTab, setHomeTab] = useState<
    "hero" | "about" | "problem_solution" | "team" | "services" | "articles"
  >("hero");

  // Tab state for Company Profile page configuration
  const [profileTab, setProfileTab] = useState<
    "hero" | "vision" | "hours" | "facilities" | "location"
  >("hero");

  // States for featured services and doctors on the homepage
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [selectedDoctors, setSelectedDoctors] = useState<number[]>([]);

  // Homepage & Company Profile Site Settings State
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isHomePage || isCompanyProfile) {
      const loadPageData = async () => {
        try {
          const promises: Promise<any>[] = [fetchAdminSettings()];
          if (isHomePage) {
            promises.push(fetchAdminServices(), fetchAdminDoctors());
          }
          const results = await Promise.all(promises);
          const stData = results[0];

          if (isHomePage && results.length >= 3) {
            const svcs = results[1];
            const docs = results[2];
            setAllServices(svcs);
            setAllDoctors(docs);

            // Set initial selected services
            if (initialPage?.featured_services && initialPage.featured_services.trim()) {
              const sIds = initialPage.featured_services
                .split(",")
                .map((id: string) => parseInt(id.trim(), 10))
                .filter((id: number) => !isNaN(id) && id > 0);
              setSelectedServices(sIds);
            } else {
              setSelectedServices(svcs.map((s: Service) => s.id));
            }

            // Set initial selected doctors
            if (initialPage?.featured_doctors && initialPage.featured_doctors.trim()) {
              const dIds = initialPage.featured_doctors
                .split(",")
                .map((id: string) => parseInt(id.trim(), 10))
                .filter((id: number) => !isNaN(id) && id > 0);
              setSelectedDoctors(dIds);
            } else {
              setSelectedDoctors(docs.map((d: Doctor) => d.id));
            }
          }

          // Map settings
          const mapped: Record<string, string> = {};
          stData.forEach((item: any) => {
            mapped[item.key] = item.value || "";
          });
          setSettings(mapped);
        } catch (e) {
          console.error("Failed to load options for page", e);
        }
      };
      loadPageData();
    }
  }, [initialPage, isHomePage, isCompanyProfile]);

  // Handle settings state change
  const handleSettingChange = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<PageFormData>({
    defaultValues: {
      title: initialPage?.title || "",
      slug: initialPage?.slug || "",
      content: initialPage?.content || "",
      meta_title: initialPage?.meta_title || "",
      meta_description: initialPage?.meta_description || "",
      company_name: initialPage?.company_name || "",
      logo_icon: initialPage?.logo_icon || "Activity",
    },
  });

  // Sync initialPage with react-hook-form whenever initialPage changes/loads
  useEffect(() => {
    if (initialPage) {
      reset({
        title: initialPage.title || "",
        slug: initialPage.slug || "",
        content: initialPage.content || "",
        meta_title: initialPage.meta_title || "",
        meta_description: initialPage.meta_description || "",
        company_name: initialPage.company_name || "",
        logo_icon: initialPage.logo_icon || "Activity",
      });
    }
  }, [initialPage, reset]);

  // Watch SEO fields in real-time to render Google Snippet preview
  const watchedTitle = watch("title");
  const watchedSlug = watch("slug");
  const watchedContent = watch("content");
  const watchedMetaTitle = watch("meta_title");
  const watchedMetaDescription = watch("meta_description");

  // Auto-generate SEO metadata from Title & Content
  const handleAutoGenerateSEO = () => {
    const titleVal = watchedTitle || "";
    const contentVal = watchedContent || "";

    if (titleVal) {
      setValue("meta_title", `${titleVal} | Klinik Amelia Medica`, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    if (contentVal) {
      const clean = contentVal
        .replace(/[#*`_\[\]()]/g, "")
        .replace(/\n+/g, " ")
        .trim();
      const snippet = clean.length > 155 ? clean.slice(0, 152) + "..." : clean;
      setValue("meta_description", snippet, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  };

  const onSubmit = async (data: PageFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const autoSlug =
        data.slug ||
        data.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "") ||
        `page-${Date.now()}`;

      const payload = {
        ...data,
        slug: autoSlug,
        featured_services: isHomePage ? selectedServices.join(",") : "",
        featured_doctors: isHomePage ? selectedDoctors.join(",") : "",
      };

      if (initialPage?.id) {
        await updateAdminPage(initialPage.id, payload);
      } else {
        await createAdminPage(payload);
      }

      // If home page or company profile, also save all section settings in bulk
      if ((isHomePage || isCompanyProfile) && Object.keys(settings).length > 0) {
        await updateAdminSettingsBulk(settings);
      }

      setSubmitStatus({
        success: true,
        message: isHomePage
          ? "Seluruh konfigurasi Beranda & Section CMS berhasil disimpan dan langsung aktif!"
          : isCompanyProfile
          ? "Seluruh konfigurasi Profil Klinik (Visi Misi, Jam Operasional, Fasilitas, dan Peta Lokasi) berhasil disimpan!"
          : "Halaman CMS berhasil disimpan di database backend!",
      });

      if (!initialPage?.id) {
        setTimeout(() => {
          router.push("/admin/pages");
          router.refresh();
        }, 1500);
      }

      setTimeout(() => setSubmitStatus(null), 4000);
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Gagal menyimpan data halaman. Periksa koneksi ke server.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (initialPage) {
      router.push("/admin/pages");
    } else {
      const values = watch();
      const isFormEmpty =
        !values.title &&
        !values.content &&
        !values.meta_title &&
        !values.meta_description &&
        !values.company_name;

      if (isFormEmpty) {
        router.push("/admin/pages");
      } else {
        if (confirm("Apakah Anda yakin ingin membatalkan dan mengosongkan form?")) {
          reset({
            title: "",
            slug: "",
            content: "",
            meta_title: "",
            meta_description: "",
            company_name: "",
            logo_icon: "Activity",
          });
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-6xl">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
            <Link href="/admin/pages" className="hover:text-teal-600 transition-colors">
              Manage Pages
            </Link>
            <span>/</span>
            <span className="text-teal-600">
              {initialPage ? `Edit: ${initialPage.title}` : "Create Page"}
            </span>
          </div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            {isHomePage ? "Konfigurasi Beranda Utama (Homepage CMS)" : isCompanyProfile ? "Konfigurasi Profil Klinik (Company Profile CMS)" : initialPage ? `Configure ${initialPage.title}` : "Create Dynamic CMS Page"}
          </h1>
          <p className="text-slate-500 text-xs md:text-sm mt-1">
            {isHomePage
              ? "Kelola semua section, teks hero, checklist layanan unggulan, testimoni, dan banner beranda."
              : isCompanyProfile
              ? "Kelola visi misi, jam operasional, layanan janji temu WA, 4 fasilitas & galeri klinik, serta peta lokasi Google Maps."
              : "Kelola rute dinamis, teks konten, serta parameter Search Engine Optimization (SEO)."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-600/60 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Simpan Semua Perubahan</span>
          </button>
        </div>
      </div>

      {/* Success / Error Alerts */}
      {submitStatus && (
        <div
          className={`p-4 rounded-xl flex items-start gap-3 border shadow-sm animate-fade-in ${
            submitStatus.success
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {submitStatus.success ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          )}
          <span className="text-sm font-bold">{submitStatus.message}</span>
        </div>
      )}

      {/* HOMEPAGE SECTION TABS */}
      {isHomePage && (
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
          <button
            type="button"
            onClick={() => setHomeTab("hero")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "hero"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>1. Hero &amp; Branding</span>
          </button>

          <button
            type="button"
            onClick={() => setHomeTab("about")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "about"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>2. Siapa Kami</span>
          </button>

          <button
            type="button"
            onClick={() => setHomeTab("problem_solution")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "problem_solution"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>3. Gejala &amp; Solusi</span>
          </button>

          <button
            type="button"
            onClick={() => setHomeTab("team")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "team"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>4. Dedikasi Tim Medis</span>
          </button>

          <button
            type="button"
            onClick={() => setHomeTab("services")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "services"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>5. Our Services (Filter)</span>
          </button>

          <button
            type="button"
            onClick={() => setHomeTab("articles")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              homeTab === "articles"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>6. Informasi Medis</span>
          </button>
        </div>
      )}

      {/* COMPANY PROFILE SECTION TABS */}
      {isCompanyProfile && (
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
          <button
            type="button"
            onClick={() => setProfileTab("hero")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              profileTab === "hero"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>1. Hero &amp; Pengantar</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab("vision")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              profileTab === "vision"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>2. Visi, Misi &amp; Statistik</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab("hours")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              profileTab === "hours"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>3. Jam Operasional &amp; Janji Temu</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab("facilities")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              profileTab === "facilities"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>4. Fasilitas &amp; Galeri</span>
          </button>

          <button
            type="button"
            onClick={() => setProfileTab("location")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              profileTab === "location"
                ? "bg-teal-700 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>5. Lokasi, Peta &amp; Kontak</span>
          </button>
        </div>
      )}

      {/* MAIN FORM GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Content Editor */}
        <div className="lg:col-span-7 space-y-6">

          {/* ======================================================== */}
          {/* TAB 1: HERO HEADER & BRANDING (or Regular Page) */}
          {/* ======================================================== */}
          {((!isHomePage && !isCompanyProfile) || (isHomePage && homeTab === "hero") || (isCompanyProfile && profileTab === "hero")) && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="font-outfit font-bold text-lg text-slate-800">
                    {isHomePage ? "Hero Header & Branding Klinik" : isCompanyProfile ? "Hero Header & Profil Klinik" : "Core Page Content"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {isHomePage
                      ? "Teks judul, badge tagline atas judul, pengantar hero, dan foto display."
                      : isCompanyProfile
                      ? "Judul profil klinik, ringkasan pengantar hero, dan branding."
                      : "Konten utama dan judul halaman dinamis."}
                  </p>
                </div>
              </div>

              {/* Badge Atas Title (Hero Tagline) */}
              {isHomePage && (
                <div className="space-y-1.5 p-4 rounded-xl bg-blue-50/50 border border-blue-100">
                  <label className="text-xs font-bold text-blue-900 uppercase tracking-wider block">
                    1. Badge Atas Title (Pill Hero Tagline)
                  </label>
                  <input
                    type="text"
                    value={settings["hero_badge_text"] || ""}
                    onChange={(e) => handleSettingChange("hero_badge_text", e.target.value)}
                    placeholder="Klinik Pratama & Layanan Medis Terpercaya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-blue-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 text-slate-800 text-xs font-semibold outline-none shadow-sm"
                  />
                  <p className="text-[11px] text-blue-600">
                    Teks badge kecil berwarna biru yang tampil persis di atas judul utama halaman beranda.
                  </p>
                </div>
              )}

              {/* Page Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {isHomePage ? "Judul Utama Beranda (Hero H1)" : "Page Title"}
                </label>
                <input
                  type="text"
                  {...register("title", {
                    required: "Judul halaman wajib diisi.",
                    minLength: { value: 3, message: "Judul minimal 3 karakter." },
                  })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 text-sm font-bold transition-all outline-none shadow-sm"
                />
                {errors.title && (
                  <span className="text-xs text-red-600 font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.title.message}
                  </span>
                )}
              </div>

              {/* Content Body / Hero Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  {isHomePage ? "Deskripsi / Paragraf Pengantar Hero" : "Page Content Body"}
                </label>
                <textarea
                  rows={isHomePage ? 4 : 8}
                  {...register("content", {
                    required: "Konten deskripsi wajib diisi.",
                    minLength: { value: 10, message: "Deskripsi minimal 10 karakter." },
                  })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 transition-all outline-none font-sans text-xs md:text-sm leading-relaxed resize-y shadow-sm"
                />
                {errors.content && (
                  <span className="text-xs text-red-600 font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.content.message}
                  </span>
                )}
              </div>

              {/* Hero Display Image (Homepage) */}
              {isHomePage && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <ImageInputWithUpload
                    label="Foto Display Hero (Samping Kanan)"
                    value={settings["hero_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop"}
                    onChange={(url) => handleSettingChange("hero_image", url)}
                    folder="general"
                    helpText="Foto tenaga medis / klinik yang tampil di sebelah kanan judul hero."
                  />
                </div>
              )}

              {/* Company Branding Settings */}
              {isHomePage && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="font-outfit font-bold text-sm text-teal-700 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-teal-600" />
                    Branding &amp; Logo Global
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Nama Klinik / Perusahaan
                      </label>
                      <input
                        type="text"
                        {...register("company_name")}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold transition-all outline-none shadow-sm"
                        placeholder="Klinik Amelia Medica"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Icon Logo Brand
                      </label>
                      <select
                        {...register("logo_icon")}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-semibold transition-all outline-none cursor-pointer shadow-sm"
                      >
                        <option value="Activity">Pulse (Activity)</option>
                        <option value="Heart">Heart (Love &amp; Care)</option>
                        <option value="Stethoscope">Stethoscope (Clinical)</option>
                        <option value="Shield">Shield (Protected Health)</option>
                        <option value="HeartPulse">Heart Pulse (Emergency)</option>
                        <option value="Beaker">Beaker (Pharmacy &amp; Lab)</option>
                        <option value="PlusCircle">Plus Circle (Medical Cross)</option>
                        <option value="Sparkles">Sparkles (Premium)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: SIAPA KAMI */}
          {/* ======================================================== */}
          {isHomePage && homeTab === "about" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    2. Section Siapa Kami &amp; Statistik
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola teks, foto perawat, card melayang, 3 counter statistik, dan daftar poin keunggulan.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Badge Section Tagline
                  </label>
                  <input
                    type="text"
                    value={settings["about_badge"] || ""}
                    onChange={(e) => handleSettingChange("about_badge", e.target.value)}
                    placeholder="Siapa Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Utama Section
                  </label>
                  <input
                    type="text"
                    value={settings["about_title"] || ""}
                    onChange={(e) => handleSettingChange("about_title", e.target.value)}
                    placeholder="Mereka yang Telah Mempercayakan Kesehatannya Kepada Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Profil Klinik
                </label>
                <textarea
                  value={settings["about_description"] || ""}
                  onChange={(e) => handleSettingChange("about_description", e.target.value)}
                  placeholder="Klinik Amelia Medica adalah penyedia layanan medis profesional..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>

              {/* Foto & Card Melayang */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <ImageInputWithUpload
                  label="Foto Perawat (Siapa Kami)"
                  value={settings["about_image"] || "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=600&auto=format&fit=crop"}
                  onChange={(url) => handleSettingChange("about_image", url)}
                  folder="general"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Tag Card Melayang Foto
                    </label>
                    <input
                      type="text"
                      value={settings["about_card_tag"] || ""}
                      onChange={(e) => handleSettingChange("about_card_tag", e.target.value)}
                      placeholder="Homecare Visit"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Judul Card Melayang Foto
                    </label>
                    <input
                      type="text"
                      value={settings["about_card_title"] || ""}
                      onChange={(e) => handleSettingChange("about_card_title", e.target.value)}
                      placeholder="Pendampingan Pasien 24 Jam Non-Stop"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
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
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider block">Statistik 1 (Layanan)</span>
                    <input
                      type="text"
                      value={settings["about_stat1_value"] || ""}
                      onChange={(e) => handleSettingChange("about_stat1_value", e.target.value)}
                      placeholder="30+"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["about_stat1_label"] || ""}
                      onChange={(e) => handleSettingChange("about_stat1_label", e.target.value)}
                      placeholder="Layanan Medis"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={settings["about_stat1_desc"] || ""}
                      onChange={(e) => handleSettingChange("about_stat1_desc", e.target.value)}
                      placeholder="Program perawatan kesehatan"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                    />
                  </div>

                  {/* Stat 2 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">Statistik 2 (Tenaga Medis)</span>
                    <input
                      type="text"
                      value={settings["about_stat2_value"] || ""}
                      onChange={(e) => handleSettingChange("about_stat2_value", e.target.value)}
                      placeholder="100+"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["about_stat2_label"] || ""}
                      onChange={(e) => handleSettingChange("about_stat2_label", e.target.value)}
                      placeholder="Tenaga Medis"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={settings["about_stat2_desc"] || ""}
                      onChange={(e) => handleSettingChange("about_stat2_desc", e.target.value)}
                      placeholder="Dokter & perawat profesional"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                    />
                  </div>

                  {/* Stat 3 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block">Statistik 3 (Cabang)</span>
                    <input
                      type="text"
                      value={settings["about_stat3_value"] || ""}
                      onChange={(e) => handleSettingChange("about_stat3_value", e.target.value)}
                      placeholder="6+"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["about_stat3_label"] || ""}
                      onChange={(e) => handleSettingChange("about_stat3_label", e.target.value)}
                      placeholder="Cabang Wilayah"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                    <input
                      type="text"
                      value={settings["about_stat3_desc"] || ""}
                      onChange={(e) => handleSettingChange("about_stat3_desc", e.target.value)}
                      placeholder="Kota operasional aktif"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-500"
                    />
                  </div>
                </div>
              </div>

              {/* Poin Keunggulan */}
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
                  onChange={(val) => handleSettingChange("about_benefits", val)}
                  placeholder="Tulis poin keunggulan..."
                  addButtonText="Tambah Poin Keunggulan"
                  accentColor="teal"
                />
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: GEJALA & SOLUSI */}
          {/* ======================================================== */}
          {isHomePage && homeTab === "problem_solution" && (
            <div className="space-y-6">
              {/* Masalah */}
              <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                    <HelpCircle className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      3.1 Section Masalah ("Apa anda pernah mengalami hal ini?")
                    </h3>
                    <p className="text-xs text-slate-400">
                      Daftar pertanyaan keluhan pasien dan foto ilustrasi perawat perempuan.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Masalah
                  </label>
                  <input
                    type="text"
                    value={settings["problem_title"] ?? ""}
                    onChange={(e) => handleSettingChange("problem_title", e.target.value)}
                    placeholder="Apa anda pernah mengalami hal ini?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-4">
                  <ImageInputWithUpload
                    label="Foto Perawat (Masalah)"
                    value={settings["problem_image"] || "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop"}
                    onChange={(url) => handleSettingChange("problem_image", url)}
                    folder="general"
                  />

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
                    onChange={(val) => handleSettingChange("problem_items", val)}
                    placeholder="Tulis keluhan pasien..."
                    addButtonText="Tambah Pertanyaan / Keluhan"
                    accentColor="teal"
                  />
                </div>
              </div>

              {/* Solusi */}
              <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-base text-slate-800">
                      3.2 Section Solusi ("Kami punya solusinya!")
                    </h3>
                    <p className="text-xs text-slate-400">
                      Daftar poin solusi keunggulan, foto tim dokter, dan teks tombol CTA WhatsApp.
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
                      value={settings["solution_title"] ?? ""}
                      onChange={(e) => handleSettingChange("solution_title", e.target.value)}
                      placeholder="Kami punya solusinya!"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                      Teks Tombol Konsultasi
                    </label>
                    <input
                      type="text"
                      value={settings["solution_button_text"] ?? ""}
                      onChange={(e) => handleSettingChange("solution_button_text", e.target.value)}
                      placeholder="Konsultasi Sekarang"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <ImageInputWithUpload
                    label="Foto Dokter / Tim Medis"
                    value={settings["solution_image"] || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"}
                    onChange={(url) => handleSettingChange("solution_image", url)}
                    folder="general"
                  />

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
                    onChange={(val) => handleSettingChange("solution_items", val)}
                    placeholder="Tulis poin solusi..."
                    addButtonText="Tambah Poin Solusi"
                    accentColor="rose"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: DEDIKASI TIM MEDIS & STAF */}
          {/* ======================================================== */}
          {isHomePage && homeTab === "team" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Users className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    4. Banner Dedikasi &amp; Foto Kelompok Tim Medis
                  </h3>
                  <p className="text-xs text-slate-400">
                    Foto banner kelompok besar dokter, perawat, dan staf klinik di beranda.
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
                    onChange={(e) => handleSettingChange("team_banner_badge", e.target.value)}
                    placeholder="Dedikasi & Pelayanan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Banner Utama
                  </label>
                  <input
                    type="text"
                    value={settings["team_banner_title"] || ""}
                    onChange={(e) => handleSettingChange("team_banner_title", e.target.value)}
                    placeholder="Tim Medis & Staf Klinik Amelia Medica"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Subjudul Komitmen
                </label>
                <input
                  type="text"
                  value={settings["team_banner_subtitle"] || ""}
                  onChange={(e) => handleSettingChange("team_banner_subtitle", e.target.value)}
                  placeholder="Satu Komitmen Untuk Kesembuhan Keluarga Anda"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Komitmen Tim Medis
                </label>
                <textarea
                  value={settings["team_banner_description"] || ""}
                  onChange={(e) => handleSettingChange("team_banner_description", e.target.value)}
                  placeholder="Seluruh dokter spesialis, bidan, perawat berlisensi, dan staf administrasi..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>

              <div className="space-y-2 pt-1 border-t border-slate-100">
                <ImageInputWithUpload
                  label="Foto Banner Kelompok Tim Medis (Landscape Besar)"
                  value={settings["team_banner_image"] || "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200"}
                  onChange={(url) => handleSettingChange("team_banner_image", url)}
                  folder="general"
                  helpText="Direkomendasikan rasio landscape lebar (16:9) resolusi tinggi."
                />
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 5: OUR SERVICES & DOKTER CHECKLIST */}
          {/* ======================================================== */}
          {isHomePage && homeTab === "services" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    5. Section Layanan Medis (Our Services) &amp; Filter Beranda
                  </h3>
                  <p className="text-xs text-slate-400">
                    Atur teks header section layanan serta centang layanan yang ingin ditampilkan pada slider beranda.
                  </p>
                </div>
              </div>

              {/* Services Section Header Texts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Badge Section Layanan
                  </label>
                  <input
                    type="text"
                    value={settings["services_section_badge"] || ""}
                    onChange={(e) => handleSettingChange("services_section_badge", e.target.value)}
                    placeholder="Services"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Layanan
                  </label>
                  <input
                    type="text"
                    value={settings["services_section_title"] || ""}
                    onChange={(e) => handleSettingChange("services_section_title", e.target.value)}
                    placeholder="Our Services"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Pengantar Section Layanan
                </label>
                <textarea
                  value={settings["services_section_description"] || ""}
                  onChange={(e) => handleSettingChange("services_section_description", e.target.value)}
                  placeholder="Setiap pelayanan dirancang dengan kasih sayang dan profesionalisme..."
                  rows={2}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-normal outline-none text-xs leading-relaxed"
                />
              </div>

              {/* Services Checkboxes Filter */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Checklist Layanan Aktif di Beranda ({selectedServices.length} dari {allServices.length} dipilih)
                    </label>
                    <p className="text-[11px] text-slate-400">
                      Hanya layanan yang dicentang yang akan tampil pada slider/carousel beranda root.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedServices(allServices.map((s) => s.id))}
                      className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[11px] transition-colors"
                    >
                      Pilih Semua
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedServices([])}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-[11px] transition-colors"
                    >
                      Kosongkan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-xl border border-slate-200 max-h-56 overflow-y-auto">
                  {allServices.map((service) => {
                    const isChecked = selectedServices.includes(service.id);
                    return (
                      <label
                        key={service.id}
                        className={`flex items-center gap-2.5 p-2 rounded-lg border text-xs font-bold cursor-pointer select-none transition-colors ${
                          isChecked
                            ? "bg-white border-teal-300 text-teal-900 shadow-sm"
                            : "bg-white/60 border-slate-200 text-slate-500 hover:bg-white"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            setSelectedServices((prev) =>
                              isChecked
                                ? prev.filter((id) => id !== service.id)
                                : [...prev, service.id]
                            );
                          }}
                          className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/20 bg-white cursor-pointer accent-teal-600"
                        />
                        <span className="truncate">{service.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Doctors Checkboxes Filter */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                      Checklist Dokter Unggulan ({selectedDoctors.length} dari {allDoctors.length} dipilih)
                    </label>
                    <p className="text-[11px] text-slate-400">
                      Dokter yang ditampilkan pada direktori dokter unggulan beranda.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDoctors(allDoctors.map((d) => d.id))}
                      className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-[11px] transition-colors"
                    >
                      Pilih Semua
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedDoctors([])}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-[11px] transition-colors"
                    >
                      Kosongkan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-4 rounded-xl border border-slate-200 max-h-56 overflow-y-auto">
                  {allDoctors.map((doctor) => {
                    const isChecked = selectedDoctors.includes(doctor.id);
                    return (
                      <label
                        key={doctor.id}
                        className={`flex items-center gap-2.5 p-2 rounded-lg border text-xs font-bold cursor-pointer select-none transition-colors ${
                          isChecked
                            ? "bg-white border-teal-300 text-teal-900 shadow-sm"
                            : "bg-white/60 border-slate-200 text-slate-500 hover:bg-white"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            setSelectedDoctors((prev) =>
                              isChecked
                                ? prev.filter((id) => id !== doctor.id)
                                : [...prev, doctor.id]
                            );
                          }}
                          className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/20 bg-white cursor-pointer accent-teal-600"
                        />
                        <span className="truncate">{doctor.name} ({doctor.specialty})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: INFORMASI MEDIS (ARTIKEL) */}
          {/* ======================================================== */}
          {isHomePage && homeTab === "articles" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Newspaper className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    6. Header Section Artikel &amp; Informasi Medis
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola teks badge dan judul untuk grid artikel kesehatan terbaru di halaman beranda.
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
                    onChange={(e) => handleSettingChange("articles_section_badge", e.target.value)}
                    placeholder="Informasi Medis"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Artikel
                  </label>
                  <input
                    type="text"
                    value={settings["articles_section_title"] || ""}
                    onChange={(e) => handleSettingChange("articles_section_title", e.target.value)}
                    placeholder="Artikel Kesehatan Terbaru"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 text-xs text-teal-800 space-y-1">
                <span className="font-bold block">💡 Info Pengelolaan Artikel:</span>
                <p className="text-slate-600 leading-relaxed">
                  Untuk menambah, mengedit, atau menghapus artikel kesehatan, gunakan menu <strong>Articles</strong> di sidebar admin. Beranda akan secara otomatis menampilkan artikel-artikel terbitan terbaru.
                </p>
                <div className="pt-2">
                  <Link
                    href="/admin/articles"
                    className="inline-flex items-center gap-1 font-bold text-teal-700 hover:underline"
                  >
                    Buka Menu Kelola Artikel <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* COMPANY PROFILE TAB 2: VISI, MISI & STATISTIK */}
          {/* ======================================================== */}
          {isCompanyProfile && profileTab === "vision" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Award className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    2. Visi, Misi &amp; Statistik Pengalaman
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola narasi visi pelayanan, daftar checklist keunggulan mutu, dan 4 angka statistik.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Badge Section Visi Misi
                  </label>
                  <input
                    type="text"
                    value={settings["profile_vision_badge"] || ""}
                    onChange={(e) => handleSettingChange("profile_vision_badge", e.target.value)}
                    placeholder="Tentang Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Visi Misi
                  </label>
                  <input
                    type="text"
                    value={settings["profile_vision_title"] || ""}
                    onChange={(e) => handleSettingChange("profile_vision_title", e.target.value)}
                    placeholder="Visi & Dedikasi Pelayanan Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              {/* Konten Paragraf Visi Misi */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Konten Paragraf Visi &amp; Dedikasi
                </label>
                <textarea
                  rows={4}
                  value={settings["profile_vision_content"] || ""}
                  onChange={(e) => handleSettingChange("profile_vision_content", e.target.value)}
                  placeholder="Di Klinik Amelia Medica, tim tenaga medis berlisensi kami berkomitmen tinggi memberikan pelayanan kesehatan..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs resize-y"
                />
                <p className="text-[11px] text-slate-400">
                  Gunakan baris baru ganda untuk membuat paragraf terpisah.
                </p>
              </div>

              {/* Checklist Keunggulan Visi Misi */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Daftar Checklist Keunggulan Medis (1 baris per poin)
                </label>
                <textarea
                  rows={4}
                  value={settings["profile_vision_benefits"] || ""}
                  onChange={(e) => handleSettingChange("profile_vision_benefits", e.target.value)}
                  placeholder="Obat & vitamin bebas bersertifikat resmi BPOM&#10;Peralatan medis steril standar rumah sakit&#10;Dokter & tenaga medis berlisensi Kemenkes aktif&#10;Layanan konsultasi dan tindakan medis profesional"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs resize-y font-mono"
                />
                <p className="text-[11px] text-slate-400">
                  Setiap baris akan ditampilkan sebagai item bercentang hijau pada halaman profil klinik.
                </p>
              </div>

              {/* 4 Statistik Pengalaman */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  4 Angka &amp; Label Statistik Pengalaman Klinis
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Statistik 1</span>
                    <input
                      type="text"
                      value={settings["profile_stat1_value"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat1_value", e.target.value)}
                      placeholder="15+"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["profile_stat1_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat1_label", e.target.value)}
                      placeholder="Tahun Pengalaman"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Statistik 2</span>
                    <input
                      type="text"
                      value={settings["profile_stat2_value"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat2_value", e.target.value)}
                      placeholder="10k+"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["profile_stat2_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat2_label", e.target.value)}
                      placeholder="Pasien Terawat"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Statistik 3</span>
                    <input
                      type="text"
                      value={settings["profile_stat3_value"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat3_value", e.target.value)}
                      placeholder="50+"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["profile_stat3_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat3_label", e.target.value)}
                      placeholder="Tenaga Medis Profesional"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Statistik 4</span>
                    <input
                      type="text"
                      value={settings["profile_stat4_value"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat4_value", e.target.value)}
                      placeholder="24/7"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={settings["profile_stat4_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_stat4_label", e.target.value)}
                      placeholder="Layanan Siaga 24/7"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* COMPANY PROFILE TAB 3: JAM OPERASIONAL & JANJI TEMU */}
          {/* ======================================================== */}
          {isCompanyProfile && profileTab === "hours" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    3. Jam Operasional &amp; Box Janji Temu
                  </h3>
                  <p className="text-xs text-slate-400">
                    Atur jadwal jam buka operasional klinik dan kartu tombol WhatsApp janji temu.
                  </p>
                </div>
              </div>

              {/* Judul Jam Operasional */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Judul Card Jam Operasional
                </label>
                <input
                  type="text"
                  value={settings["profile_hours_title"] || ""}
                  onChange={(e) => handleSettingChange("profile_hours_title", e.target.value)}
                  placeholder="Jam Operasional Layanan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* 3 Sesi Jam Operasional */}
              <div className="space-y-3 p-4 bg-slate-50/70 rounded-xl border border-slate-200/70">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Jadwal Operasional (3 Sesi)
                </span>

                {/* Sesi 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-3 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Hari Kerja (Label)</label>
                    <input
                      type="text"
                      value={settings["profile_hours_weekday_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_weekday_label", e.target.value)}
                      placeholder="Senin - Jumat"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Jam Hari Kerja</label>
                    <input
                      type="text"
                      value={settings["profile_hours_weekday_time"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_weekday_time", e.target.value)}
                      placeholder="08:00 - 21:00 WIB"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium font-mono"
                    />
                  </div>
                </div>

                {/* Sesi 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-3 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Akhir Pekan (Label)</label>
                    <input
                      type="text"
                      value={settings["profile_hours_weekend_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_weekend_label", e.target.value)}
                      placeholder="Sabtu - Minggu"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Jam Akhir Pekan</label>
                    <input
                      type="text"
                      value={settings["profile_hours_weekend_time"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_weekend_time", e.target.value)}
                      placeholder="08:00 - 20:00 WIB"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium font-mono"
                    />
                  </div>
                </div>

                {/* Sesi 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-3 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Hari Libur (Label)</label>
                    <input
                      type="text"
                      value={settings["profile_hours_holiday_label"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_holiday_label", e.target.value)}
                      placeholder="Hari Libur Nasional"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500 block mb-1">Keterangan Hari Libur</label>
                    <input
                      type="text"
                      value={settings["profile_hours_holiday_time"] || ""}
                      onChange={(e) => handleSettingChange("profile_hours_holiday_time", e.target.value)}
                      placeholder="Buka (Sesuai Jadwal Siaga)"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Box Janji Temu WhatsApp */}
              <div className="space-y-4 p-4 bg-teal-50/50 rounded-xl border border-teal-100">
                <span className="text-xs font-bold text-teal-900 uppercase tracking-wider block">
                  Box Kontak Janji Temu WhatsApp
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-600 block">Tagline Box</label>
                    <input
                      type="text"
                      value={settings["profile_consultation_tag"] || ""}
                      onChange={(e) => handleSettingChange("profile_consultation_tag", e.target.value)}
                      placeholder="Layanan Konsultasi & Janji Temu"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-600 block">Teks Tombol CTA</label>
                    <input
                      type="text"
                      value={settings["profile_consultation_cta"] || ""}
                      onChange={(e) => handleSettingChange("profile_consultation_cta", e.target.value)}
                      placeholder="Hubungi WhatsApp Kami"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 block">Deskripsi Box</label>
                  <textarea
                    rows={2}
                    value={settings["profile_consultation_note"] || ""}
                    onChange={(e) => handleSettingChange("profile_consultation_note", e.target.value)}
                    placeholder="Hubungi staf dan koordinator medis kami secara cepat melalui WhatsApp resmi."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* COMPANY PROFILE TAB 4: FASILITAS & GALERI KLINIK */}
          {/* ======================================================== */}
          {isCompanyProfile && profileTab === "facilities" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    4. Fasilitas &amp; Galeri Foto Klinik
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola 4 kartu fasilitas medis lengkap dengan judul, deskripsi, dan upload foto.
                  </p>
                </div>
              </div>

              {/* Header Section Fasilitas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Badge Section Fasilitas
                  </label>
                  <input
                    type="text"
                    value={settings["facilities_badge"] || ""}
                    onChange={(e) => handleSettingChange("facilities_badge", e.target.value)}
                    placeholder="Fasilitas Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Fasilitas
                  </label>
                  <input
                    type="text"
                    value={settings["facilities_title"] || ""}
                    onChange={(e) => handleSettingChange("facilities_title", e.target.value)}
                    placeholder="Fasilitas & Galeri Klinik"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Pengantar Fasilitas
                </label>
                <textarea
                  rows={2}
                  value={settings["facilities_description"] || ""}
                  onChange={(e) => handleSettingChange("facilities_description", e.target.value)}
                  placeholder="Kami menghadirkan kenyamanan klinik modern dengan standar kebersihan dan sterilisasi alat medis yang ketat."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs resize-none"
                />
              </div>

              {/* 4 Cards Fasilitas */}
              <div className="space-y-6 pt-4 border-t border-slate-100">
                {[
                  { num: 1, titleKey: "facility_1_title", descKey: "facility_1_desc", imgKey: "facility_1_image", defaultTitle: "Lobi & Resepsionis" },
                  { num: 2, titleKey: "facility_2_title", descKey: "facility_2_desc", imgKey: "facility_2_image", defaultTitle: "Ruang Tindakan Medis" },
                  { num: 3, titleKey: "facility_3_title", descKey: "facility_3_desc", imgKey: "facility_3_image", defaultTitle: "Poli Dental Estetika" },
                  { num: 4, titleKey: "facility_4_title", descKey: "facility_4_desc", imgKey: "facility_4_image", defaultTitle: "Ruang Konsultasi Privat" }
                ].map((f) => (
                  <div key={f.num} className="p-5 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-4">
                    <span className="font-outfit font-bold text-sm text-teal-800 block">
                      Fasilitas #{f.num}: {settings[f.titleKey] || f.defaultTitle}
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                          Judul Fasilitas #{f.num}
                        </label>
                        <input
                          type="text"
                          value={settings[f.titleKey] || ""}
                          onChange={(e) => handleSettingChange(f.titleKey, e.target.value)}
                          placeholder={f.defaultTitle}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold outline-none text-xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                          Deskripsi Fasilitas #{f.num}
                        </label>
                        <textarea
                          rows={2}
                          value={settings[f.descKey] || ""}
                          onChange={(e) => handleSettingChange(f.descKey, e.target.value)}
                          placeholder="Penjelasan singkat kenyamanan dan peralatan fasilitas..."
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold outline-none text-xs resize-none"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <ImageInputWithUpload
                        label={`Foto Fasilitas #${f.num}`}
                        value={settings[f.imgKey] || ""}
                        onChange={(url) => handleSettingChange(f.imgKey, url)}
                        placeholder="https://images.unsplash.com/..."
                        folder="general"
                        helpText="Upload foto fasilitas klinik (PNG/JPG/WEBP) atau tempel URL gambar."
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* COMPANY PROFILE TAB 5: LOKASI, PETA & KONTAK */}
          {/* ======================================================== */}
          {isCompanyProfile && profileTab === "location" && (
            <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-base text-slate-800">
                    5. Lokasi, Peta Google Maps &amp; Kontak Klinik
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola iframe Google Maps interaktif, tautan petunjuk arah, alamat, telepon, dan fasilitas parkir.
                  </p>
                </div>
              </div>

              {/* Badge & Title Lokasi */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Badge Section Lokasi
                  </label>
                  <input
                    type="text"
                    value={settings["location_badge"] || ""}
                    onChange={(e) => handleSettingChange("location_badge", e.target.value)}
                    placeholder="Temukan Kami"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Judul Section Lokasi
                  </label>
                  <input
                    type="text"
                    value={settings["location_title"] || ""}
                    onChange={(e) => handleSettingChange("location_title", e.target.value)}
                    placeholder="Lokasi & Alamat Klinik"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Deskripsi Pengantar Lokasi
                </label>
                <textarea
                  rows={2}
                  value={settings["location_description"] || ""}
                  onChange={(e) => handleSettingChange("location_description", e.target.value)}
                  placeholder="Lokasi Klinik Amelia Medica berada di posisi strategis untuk memudahkan akses pelayanan kesehatan..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs resize-none"
                />
              </div>

              {/* Google Maps Embed Iframe URL */}
              <div className="space-y-1.5 p-4 rounded-xl bg-blue-50/50 border border-blue-100">
                <label className="text-xs font-bold text-blue-900 uppercase tracking-wider block">
                  Google Maps Embed Iframe URL (Peta Interaktif)
                </label>
                <input
                  type="text"
                  value={settings["google_maps_embed_url"] || ""}
                  onChange={(e) => handleSettingChange("google_maps_embed_url", e.target.value)}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-slate-800 font-mono text-xs outline-none"
                />
                <p className="text-[11px] text-blue-600 leading-relaxed">
                  💡 <strong>Cara Ambil:</strong> Buka Google Maps &rarr; Cari klinik &rarr; Klik <em>Share (Bagikan)</em> &rarr; Pilih tab <em>Embed a map (Sematkan peta)</em> &rarr; Copy link di dalam <code>src=&quot;...&quot;</code> lalu paste di sini.
                </p>
              </div>

              {/* Link Direct Google Maps */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Link Google Maps Langsung (Tombol Petunjuk Arah)
                </label>
                <input
                  type="text"
                  value={settings["google_maps_url"] || ""}
                  onChange={(e) => handleSettingChange("google_maps_url", e.target.value)}
                  placeholder="https://maps.app.goo.gl/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* Alamat Lengkap */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Alamat Lengkap Klinik
                </label>
                <textarea
                  rows={2}
                  value={settings["company_address"] || ""}
                  onChange={(e) => handleSettingChange("company_address", e.target.value)}
                  placeholder="Jl. Raya Pulo Gebang No.Kel, RT.5/RW.4, Ujung Menteng, Kec. Cakung..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs resize-none"
                />
              </div>

              {/* Telepon, Email, Parkir */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Telepon Kantor
                  </label>
                  <input
                    type="text"
                    value={settings["company_phone"] || ""}
                    onChange={(e) => handleSettingChange("company_phone", e.target.value)}
                    placeholder="(021) 480 9168"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Email Resmi
                  </label>
                  <input
                    type="text"
                    value={settings["contact_email"] || ""}
                    onChange={(e) => handleSettingChange("contact_email", e.target.value)}
                    placeholder="info@ameliamedica.com"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                    Info Fasilitas Parkir
                  </label>
                  <input
                    type="text"
                    value={settings["clinic_parking_note"] || ""}
                    onChange={(e) => handleSettingChange("clinic_parking_note", e.target.value)}
                    placeholder="Tersedia Area Parkir Nyaman & Gratis"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 font-semibold outline-none text-xs"
                  />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: SEO Configurations and live Google Snippet */}
        <div className="lg:col-span-5 space-y-6">
          {/* SEO Input Form */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 gap-2">
              <div>
                <h3 className="font-outfit font-bold text-lg text-slate-800">
                  SEO Metadata
                </h3>
                <p className="text-[11px] text-slate-400">Google &amp; WhatsApp Preview</p>
              </div>
              <button
                type="button"
                onClick={handleAutoGenerateSEO}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-700 font-bold text-xs transition-all shadow-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                title="Otomatis isi Meta Title dan Meta Description dari Judul dan Konten"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
                Auto Generate
              </button>
            </div>

            {/* Meta Title */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Meta Title
                </label>
                <span
                  className={`text-[10px] font-mono font-bold ${
                    (watchedMetaTitle?.length || 0) > 70 ? "text-amber-600" : "text-slate-400"
                  }`}
                >
                  {watchedMetaTitle?.length || 0}/70 karakter
                </span>
              </div>
              <input
                type="text"
                {...register("meta_title")}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 transition-all outline-none text-sm shadow-sm"
                placeholder="Klinik Amelia Medica - Portal Layanan Medis"
              />
            </div>

            {/* Meta Description */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Meta Description
                </label>
                <span
                  className={`text-[10px] font-mono font-bold ${
                    (watchedMetaDescription?.length || 0) > 160
                      ? "text-amber-600"
                      : "text-slate-400"
                  }`}
                >
                  {watchedMetaDescription?.length || 0}/160 karakter
                  {(watchedMetaDescription?.length || 0) > 160 && " (akan terpotong di Google)"}
                </span>
              </div>
              <textarea
                rows={4}
                {...register("meta_description")}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 transition-all outline-none text-sm resize-none shadow-sm"
                placeholder="Pelayanan kesehatan komprehensif dan terpercaya Klinik Amelia Medica..."
              />
            </div>
          </div>

          {/* Premium Real-Time SEO snippet preview */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4 shadow-sm">
            <h3 className="font-outfit font-bold text-sm text-slate-500 flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-600 animate-pulse" />
              Real-Time Search Result Preview
            </h3>

            {/* Mock Google Snippet Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 shadow-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                  <span className="text-[10px] text-slate-500 font-semibold">A</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono truncate">
                  https://ameliamedica.com{" "}
                  <span className="text-slate-400">
                    › {watchedSlug || initialPage?.slug || "new-page"}
                  </span>
                </div>
              </div>

              {/* Blue Link Title */}
              <h4 className="text-blue-600 hover:underline font-semibold text-lg leading-tight cursor-pointer truncate">
                {watchedMetaTitle ||
                  (watchedTitle
                    ? `${watchedTitle} | Klinik Amelia Medica`
                    : "Please enter a page title")}
              </h4>

              {/* Description Snippet */}
              <p className="text-xs text-slate-500 leading-relaxed break-words line-clamp-2">
                {watchedMetaDescription ||
                  (watchedContent
                    ? watchedContent
                        .replace(/[#*`_\[\]()]/g, "")
                        .replace(/\n+/g, " ")
                        .slice(0, 155) + "..."
                    : "Deskripsi halaman otomatis diindeks dari konten pembuka halaman.")}
              </p>
            </div>

            <p className="text-[10px] text-slate-400 italic">
              * Jika Meta Description dikosongkan, sistem secara otomatis mengekstrak ringkasan dari konten halaman.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
