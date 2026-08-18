"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Page, updateAdminPage, createAdminPage, Service, Doctor, fetchAdminServices, fetchAdminDoctors } from "@/lib/api";
import { AlertCircle, ArrowLeft, CheckCircle2, Globe, Save, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

  // States for featured services and doctors on the homepage
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [selectedDoctors, setSelectedDoctors] = useState<number[]>([]);

  useEffect(() => {
    if (initialPage?.slug === "home") {
      const loadChoices = async () => {
        try {
          const svcs = await fetchAdminServices();
          const docs = await fetchAdminDoctors();
          setAllServices(svcs);
          setAllDoctors(docs);
          
          // Set initially selected IDs
          const sIds = initialPage.featured_services
            ? initialPage.featured_services.split(",").map(Number)
            : svcs.map(s => s.id); // default to all if none set yet
          const dIds = initialPage.featured_doctors
            ? initialPage.featured_doctors.split(",").map(Number)
            : docs.map(d => d.id); // default to all if none set yet
            
          setSelectedServices(sIds);
          setSelectedDoctors(dIds);
        } catch (e) {
          console.error("Failed to load options", e);
        }
      };
      loadChoices();
    }
  }, [initialPage]);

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
      setValue("meta_title", `${titleVal} | Klinik Amelia Medica`, { shouldValidate: true, shouldDirty: true });
    }

    if (contentVal) {
      const clean = contentVal
        .replace(/[#*`_\[\]()]/g, "")
        .replace(/\n+/g, " ")
        .trim();
      const snippet = clean.length > 155 ? clean.slice(0, 152) + "..." : clean;
      setValue("meta_description", snippet, { shouldValidate: true, shouldDirty: true });
    }
  };

  const onSubmit = async (data: PageFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const autoSlug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || `page-${Date.now()}`;
      const payload = {
        ...data,
        slug: autoSlug,
        featured_services: initialPage?.slug === "home" ? selectedServices.join(",") : "",
        featured_doctors: initialPage?.slug === "home" ? selectedDoctors.join(",") : "",
      };

      if (initialPage?.id) {
        await updateAdminPage(initialPage.id, payload);
        setSubmitStatus({
          success: true,
          message: "Page SEO configurations updated successfully in Laravel backend!",
        });
      } else {
        await createAdminPage(payload);
        setSubmitStatus({
          success: true,
          message: "New CMS Page created successfully in Laravel backend!",
        });
        // Redirect to pages list after short delay
        setTimeout(() => {
          router.push("/admin/pages");
          router.refresh();
        }, 1500);
      }
      // Clear alert after 4 seconds
      setTimeout(() => setSubmitStatus(null), 4000);
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Failed to save page data. Connection error.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (initialPage) {
      // Edit mode: close and return to pages list
      router.push("/admin/pages");
    } else {
      // Create mode
      const values = watch();
      const isFormEmpty =
        !values.title &&
        !values.content &&
        !values.meta_title &&
        !values.meta_description &&
        !values.company_name;

      if (isFormEmpty) {
        // If already empty: close and return to previous page
        router.push("/admin/pages");
      } else {
        // If filled: confirm and clear fields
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
            <Link href="/admin/pages" className="hover:text-teal-600 transition-colors">
              Manage Pages
            </Link>
            <span>/</span>
            <span className="text-teal-600">{initialPage ? "Edit Settings" : "Create Page"}</span>
          </div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            {initialPage ? `Configure ${initialPage.title}` : "Create Dynamic CMS Page"}
          </h1>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-500 hover:text-slate-850 hover:bg-slate-50 transition-colors shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white text-sm font-bold shadow-sm transition-all hover:shadow hover:scale-[1.02] active:scale-[0.98]"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {initialPage ? "Save Changes" : "Create Page"}
          </button>
        </div>
      </div>

      {/* Success / Error Alerts */}
      {submitStatus && (
        <div
          className={`p-4 rounded-xl flex items-start gap-3 border shadow-sm ${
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
          <span className="text-sm font-semibold">{submitStatus.message}</span>
        </div>
      )}

      {/* Form Content Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Main content editors (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
            <h3 className="font-outfit font-bold text-lg text-slate-850 border-b border-slate-100 pb-3">
              Core Page Content
            </h3>

            {/* Page Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Page Title
              </label>
              <input
                type="text"
                {...register("title", {
                  required: "Page title is required.",
                  minLength: { value: 3, message: "Title must be at least 3 characters." },
                })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 transition-all outline-none shadow-sm"
                placeholder="Innovating the Future"
              />
              {errors.title && (
                <span className="text-xs text-red-650 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.title.message}
                </span>
              )}
            </div>

            {/* Content Body */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Page Content Body (Markdown/Text)
              </label>
              <textarea
                rows={8}
                {...register("content", {
                  required: "Page content is required.",
                  minLength: { value: 10, message: "Content must be at least 10 characters." },
                })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 transition-all outline-none font-sans leading-relaxed resize-y shadow-sm"
                placeholder="Write page paragraph elements here..."
              />
              {errors.content && (
                <span className="text-xs text-red-655 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.content.message}
                </span>
              )}
            </div>

            {/* If home page, show selectors for Featured Services, Doctors and Logo Settings */}
            {initialPage?.slug === "home" && (
              <div className="space-y-6 pt-5 border-t border-slate-100">
                
                {/* Company Branding Settings */}
                <div className="space-y-4 pb-5 border-b border-slate-100">
                  <h4 className="font-outfit font-bold text-base text-teal-700 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600 animate-pulse" />
                    Company Branding & Logo
                  </h4>
                  <p className="text-xs text-slate-400">
                    Configure your dynamic company name and logo icon. This updates the global header and footer instantly.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Company Name
                      </label>
                      <input
                        type="text"
                        {...register("company_name", {
                          required: initialPage?.slug === "home" ? "Company name is required." : false
                        })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-850 transition-all outline-none shadow-sm"
                        placeholder="Klinik Amelia Medica"
                      />
                      {errors.company_name && (
                        <span className="text-xs text-red-650 font-semibold flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.company_name.message}
                        </span>
                      )}
                    </div>

                    {/* Company Logo Icon */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        Company Logo Icon
                      </label>
                      <select
                        {...register("logo_icon")}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-850 transition-all outline-none cursor-pointer shadow-sm"
                      >
                        <option value="Activity">Pulse (Activity)</option>
                        <option value="Heart">Heart (Love & Care)</option>
                        <option value="Stethoscope">Stethoscope (Clinical)</option>
                        <option value="Shield">Shield (Protected Health)</option>
                        <option value="HeartPulse">Heart Pulse (Emergency)</option>
                        <option value="Beaker">Beaker (Pharmacy & Lab)</option>
                        <option value="PlusCircle">Plus Circle (Medical Cross)</option>
                        <option value="Sparkles">Sparkles (Premium)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <h4 className="font-outfit font-bold text-base text-teal-700 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-teal-650" />
                  Featured Homepage Content
                </h4>
                <p className="text-xs text-slate-400">
                  Select which services and doctors appear on the homepage. If none are selected, all will be shown.
                </p>

                {/* Services Checkboxes */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Featured Services ({selectedServices.length} selected)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50/50 p-4 rounded-xl border border-slate-200/80 max-h-48 overflow-y-auto">
                    {allServices.map(service => {
                      const isChecked = selectedServices.includes(service.id);
                      return (
                        <label key={service.id} className="flex items-center gap-2.5 text-xs text-slate-650 hover:text-slate-850 cursor-pointer select-none font-semibold">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              setSelectedServices(prev =>
                                isChecked
                                  ? prev.filter(id => id !== service.id)
                                  : [...prev, service.id]
                              );
                            }}
                            className="w-3.5 h-3.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500/20 bg-white cursor-pointer accent-teal-650"
                          />
                          {service.name}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Doctors Checkboxes */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Featured Doctors ({selectedDoctors.length} selected)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50/50 p-4 rounded-xl border border-slate-200/80 max-h-48 overflow-y-auto">
                    {allDoctors.map(doctor => {
                      const isChecked = selectedDoctors.includes(doctor.id);
                      return (
                        <label key={doctor.id} className="flex items-center gap-2.5 text-xs text-slate-650 hover:text-slate-850 cursor-pointer select-none font-semibold">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              setSelectedDoctors(prev =>
                                isChecked
                                  ? prev.filter(id => id !== doctor.id)
                                  : [...prev, doctor.id]
                              );
                            }}
                            className="w-3.5 h-3.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500/20 bg-white cursor-pointer accent-teal-655"
                          />
                          {doctor.name}
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: SEO Configurations and live Google Snippet (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          {/* SEO Input Form */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 gap-2">
              <div>
                <h3 className="font-outfit font-bold text-lg text-slate-800">
                  SEO Metadata
                </h3>
                <p className="text-[11px] text-slate-400">Google & WhatsApp Preview</p>
              </div>
              <button
                type="button"
                onClick={handleAutoGenerateSEO}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-750 font-bold text-xs transition-all shadow-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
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
                <span className={`text-[10px] font-mono font-bold ${
                  (watchedMetaTitle?.length || 0) > 70 ? "text-amber-600" : "text-slate-400"
                }`}>
                  {watchedMetaTitle?.length || 0}/70 karakter
                </span>
              </div>
              <input
                type="text"
                {...register("meta_title")}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-850 transition-all outline-none text-sm shadow-sm"
                placeholder="Klinik Amelia Medica - Portal Layanan Medis"
              />
            </div>

            {/* Meta Description */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Meta Description
                </label>
                <span className={`text-[10px] font-mono font-bold ${
                  (watchedMetaDescription?.length || 0) > 160 ? "text-amber-600" : "text-slate-400"
                }`}>
                  {watchedMetaDescription?.length || 0}/160 karakter
                  {(watchedMetaDescription?.length || 0) > 160 && " (akan terpotong di Google)"}
                </span>
              </div>
              <textarea
                rows={4}
                {...register("meta_description")}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-855 transition-all outline-none text-sm resize-none shadow-sm"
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
                  https://ameliamedica.com <span className="text-slate-450">› {watchedSlug || initialPage?.slug || "new-page"}</span>
                </div>
              </div>
              
              {/* Blue Link Title */}
              <h4 className="text-blue-600 hover:underline font-semibold text-lg leading-tight cursor-pointer truncate">
                {watchedMetaTitle || (watchedTitle ? `${watchedTitle} | Klinik Amelia Medica` : "Please enter a page title")}
              </h4>
              
              {/* Description Snippet */}
              <p className="text-xs text-slate-500 leading-relaxed break-words line-clamp-2">
                {watchedMetaDescription || (watchedContent ? watchedContent.replace(/[#*`_\[\]()]/g, "").replace(/\n+/g, " ").slice(0, 155) + "..." : "Deskripsi halaman otomatis diindeks dari konten pembuka halaman.")}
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
