import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Product,
  ProductCategory,
  updateAdminProduct,
  createAdminProduct,
  fetchAdminProductCategories,
  createAdminProductCategory,
} from "@/lib/api";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Globe,
  Image as ImageIcon,
  Link2,
  Search,
  Sparkles,
  Tag,
  Plus,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

interface ProductFormData {
  name: string;
  slug: string;
  description: string;
  image_url: string;
  tokopedia_url: string;
  shopee_url: string;
  price: string;
  category: string;
  stock_status: string;
  meta_title: string;
  meta_description: string;
  publish_portal: boolean;
}

interface ProductFormProps {
  initialProduct?: Product;
}

export default function ProductForm({ initialProduct }: ProductFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  // Dynamic Categories state
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Quick Add Category Modal state
  const [showAddCatModal, setShowAddCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [isSubmittingCat, setIsSubmittingCat] = useState(false);
  const [catError, setCatError] = useState("");

  // Track if user manually typed in SEO fields
  const [isMetaTitleManual, setIsMetaTitleManual] = useState(
    Boolean(initialProduct?.meta_title)
  );
  const [isMetaDescManual, setIsMetaDescManual] = useState(
    Boolean(initialProduct?.meta_description)
  );

  // Price Display state (formats numbers with thousands separators while embedding Rp)
  const [priceDisplay, setPriceDisplay] = useState(() => {
    if (!initialProduct?.price) return "";
    const raw = initialProduct.price.replace(/[^0-9]/g, "");
    return raw ? parseInt(raw, 10).toLocaleString("id-ID") : "";
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: {
      name: initialProduct?.name || "",
      slug: initialProduct?.slug || "",
      description: initialProduct?.description || "",
      image_url: initialProduct?.image_url || "",
      tokopedia_url: initialProduct?.tokopedia_url || "",
      shopee_url: initialProduct?.shopee_url || "",
      price: initialProduct?.price || "",
      category: initialProduct?.category || "Pereda Nyeri",
      stock_status: initialProduct?.stock_status || "Tersedia",
      meta_title: initialProduct?.meta_title || "",
      meta_description: initialProduct?.meta_description || "",
      publish_portal: initialProduct ? (initialProduct.publish_portal !== false) : true,
    },
  });

  // Handle Price Change with instant formatting
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    if (!raw) {
      setPriceDisplay("");
      setValue("price", "", { shouldValidate: true });
      return;
    }
    const num = parseInt(raw, 10);
    const formatted = num.toLocaleString("id-ID");
    setPriceDisplay(formatted);
    setValue("price", `Rp ${formatted}`, { shouldValidate: true });
  };

  // Load Categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      setLoadingCategories(true);
      try {
        const data = await fetchAdminProductCategories();
        setCategories(data);
        // If initialProduct has a category, ensure it's selected; otherwise default to first category if empty
        if (!initialProduct?.category && data.length > 0) {
          setValue("category", data[0].name);
        }
      } catch (err) {
        console.error("Failed to load product categories", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, [initialProduct, setValue]);

  // Quick Create Category Handler
  const handleQuickCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) {
      setCatError("Nama kategori wajib diisi.");
      return;
    }

    setIsSubmittingCat(true);
    setCatError("");
    try {
      const created = await createAdminProductCategory({ name: newCatName.trim() });
      setCategories((prev) => [...prev, created]);
      setValue("category", created.name);
      setNewCatName("");
      setShowAddCatModal(false);
    } catch (err: any) {
      setCatError(err?.message || "Gagal membuat kategori baru.");
    } finally {
      setIsSubmittingCat(false);
    }
  };

  // Watch fields in real-time
  const watchedName = watch("name");
  const watchedDescription = watch("description") || "";
  const watchedImageUrl = watch("image_url");
  const watchedMetaTitle = watch("meta_title") || "";
  const watchedMetaDescription = watch("meta_description") || "";

  // Auto-generate slug and live auto-fill SEO meta on name change
  useEffect(() => {
    if (!initialProduct && watchedName) {
      const generatedSlug = watchedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug, { shouldValidate: true });
    }
    if (!isMetaTitleManual) {
      setValue(
        "meta_title",
        watchedName ? `${watchedName} | Apotek Klinik Amelia Medica` : ""
      );
    }
  }, [watchedName, initialProduct, isMetaTitleManual, setValue]);

  // Live auto-fill SEO meta description on description change
  useEffect(() => {
    if (!isMetaDescManual) {
      const cleanDesc = watchedDescription.replace(/\s+/g, " ").trim();
      setValue("meta_description", cleanDesc.slice(0, 155));
    }
  }, [watchedDescription, isMetaDescManual, setValue]);

  // One-click Auto Fill SEO (reset manual override)
  const handleAutoFillSEO = () => {
    setIsMetaTitleManual(false);
    setIsMetaDescManual(false);
    const name = watch("name") || "";
    const desc = watch("description") || "";
    if (name) {
      setValue("meta_title", `${name} | Apotek Klinik Amelia Medica`);
    }
    if (desc) {
      const cleanDesc = desc.replace(/\s+/g, " ").trim();
      setValue("meta_description", cleanDesc.slice(0, 155));
    } else if (name) {
      setValue("meta_description", `Beli ${name} asli dan berkualitas di Apotek Klinik Amelia Medica.`);
    }
  };

  const formatUrl = (url?: string): string => {
    if (!url || !url.trim()) return "";
    const trimmed = url.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      return `https://${trimmed}`;
    }
    return trimmed;
  };

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const autoSlug =
        data.slug ||
        data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") ||
        `product-${Date.now()}`;

      const finalMetaTitle =
        data.meta_title?.trim() ||
        `${data.name} | Apotek Klinik Amelia Medica`;

      const finalMetaDesc =
        data.meta_description?.trim() ||
        (data.description
          ? data.description.replace(/\s+/g, " ").trim().slice(0, 155)
          : `Beli ${data.name} di Apotek Klinik Amelia Medica. Produk asli, terjamin, dan berkualitas.`);

      const payload = {
        ...data,
        slug: autoSlug,
        meta_title: finalMetaTitle,
        meta_description: finalMetaDesc,
        tokopedia_url: formatUrl(data.tokopedia_url) || undefined,
        shopee_url: formatUrl(data.shopee_url) || undefined,
      };

      if (initialProduct?.id) {
        await updateAdminProduct(initialProduct.id, payload);
        setSubmitStatus({
          success: true,
          message: "Data produk berhasil diperbarui di database Klinik Amelia Medica!",
        });
      } else {
        await createAdminProduct(payload);
        setSubmitStatus({
          success: true,
          message: "Produk katalog baru berhasil ditambahkan!",
        });
        setTimeout(() => {
          router.push("/admin/products");
          router.refresh();
        }, 1500);
      }
      // Clear alert after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error: any) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal menyimpan konfigurasi produk. Silakan periksa kembali isian form Anda.";
      setSubmitStatus({
        success: false,
        message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (initialProduct) {
      // Edit mode: close and return to product list
      router.push("/admin/products");
    } else {
      // Create mode
      const values = watch();
      const isFormEmpty =
        !values.name &&
        !values.description &&
        !values.image_url &&
        !values.price &&
        !values.tokopedia_url &&
        !values.shopee_url &&
        !values.meta_title &&
        !values.meta_description;

      if (isFormEmpty) {
        // If already empty: close and return to previous page
        router.push("/admin/products");
      } else {
        // If filled: confirm and clear fields
        if (confirm("Apakah Anda yakin ingin membatalkan dan mengosongkan form?")) {
          reset({
            name: "",
            slug: "",
            description: "",
            image_url: "",
            tokopedia_url: "",
            shopee_url: "",
            price: "",
            category: "PEREDA NYERI",
            stock_status: "Tersedia",
            meta_title: "",
            meta_description: "",
            publish_portal: true,
          });
        }
      }
    }
  };

  return (
    <>
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-slate-700">
      
      {/* Header Panel (Image 1 Layout) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          {/* Back button */}
          <Link 
            href="/admin/products" 
            className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-teal-700 transition-colors mb-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Products
          </Link>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            {initialProduct ? `Edit ${initialProduct.name}` : "Create New Product"}
          </h1>
        </div>

        {/* Action triggers */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="px-5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-1.5"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : null}
            {initialProduct ? "Save Changes" : "Create Product"}
          </button>
        </div>
      </div>

      {/* Action alerts */}
      {submitStatus && (
        <div
          className={`p-4 rounded-xl flex items-start gap-3 border ${
            submitStatus.success
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {submitStatus.success ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span className="text-sm font-bold">{submitStatus.message}</span>
        </div>
      )}

      {/* 2-Column Grid Layout (Image 1 Mockup) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (7 cols): Basic info + Fulfillment */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Basic Information card */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3">
              Basic Information
            </h3>

            {/* Product Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Product Name
              </label>
              <input
                type="text"
                {...register("name", {
                  required: "Product name is required.",
                  minLength: { value: 3, message: "Name must be at least 3 characters." },
                })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 transition-all outline-none text-sm font-semibold"
                placeholder="Advanced Omega-3 Supplement"
              />
              {errors.name && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Description textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Description
              </label>
              <textarea
                rows={5}
                {...register("description", {
                  required: "Product description is required.",
                })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 transition-all outline-none text-sm leading-relaxed"
                placeholder="High-quality Omega-3 fatty acids designed to support heart health and cognitive function..."
              />
              {errors.description && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.description.message}
                </span>
              )}
            </div>

            {/* Image Upload & Direct URL Component */}
            <ImageInputWithUpload
              label="Product Image"
              value={watchedImageUrl || ""}
              onChange={(url) => setValue("image_url", url, { shouldValidate: true })}
              folder="products"
              placeholder="https://example.com/images/omega3.jpg"
              helpText="Pilih upload file lokal (PNG, JPG, WEBP maks 10 MB) atau masukkan link URL gambar."
            />
          </div>

          {/* Pricing, Inventory & Fulfillment card */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3">
              Pricing, Inventory &amp; Fulfillment
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Price */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Harga Produk (Rp) <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 font-extrabold text-xs border border-teal-200/80 select-none shadow-xs">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={priceDisplay}
                    onChange={handlePriceChange}
                    placeholder="35.000"
                    className="w-full pl-14 pr-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-bold outline-none text-sm"
                  />
                </div>
                {errors.price && (
                  <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.price.message}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Stock Status
                </label>
                <select
                  {...register("stock_status")}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-semibold outline-none text-sm bg-white"
                >
                  <option value="Tersedia">Tersedia</option>
                  <option value="Stok Menipis">Stok Menipis</option>
                </select>
              </div>
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Kategori Produk
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setNewCatName("");
                    setCatError("");
                    setShowAddCatModal(true);
                  }}
                  className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Tambah Kategori Baru</span>
                </button>
              </div>

              <select
                {...register("category")}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-semibold outline-none text-sm bg-white"
              >
                {loadingCategories ? (
                  <option value="">Memuat kategori...</option>
                ) : categories.length === 0 ? (
                  <option value="Umum">Umum</option>
                ) : (
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Tokopedia URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Tokopedia URL
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-slate-400">
                  <Link2 className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  {...register("tokopedia_url")}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 transition-all outline-none text-sm"
                  placeholder="https://tokopedia.com/..."
                />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                Outbound redirection link for Tokopedia.
              </p>
            </div>

            {/* Shopee URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Shopee URL
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-slate-400">
                  <Link2 className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  {...register("shopee_url")}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 transition-all outline-none text-sm"
                  placeholder="https://shopee.co.id/..."
                />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                Outbound redirection link for Shopee.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): SEO + Visibility */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* SEO Settings card */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-outfit font-extrabold text-lg text-slate-800 flex items-center gap-2">
                <Search className="w-4 h-4 text-teal-600" />
                SEO Settings
              </h3>
              <button
                type="button"
                onClick={handleAutoFillSEO}
                className="text-[11px] font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200/60 transition-all"
                title="Isi otomatis Meta Title & Meta Description dari nama dan deskripsi produk"
              >
                <Sparkles className="w-3 h-3 text-teal-600 animate-pulse" />
                <span>Auto-Isi SEO</span>
              </button>
            </div>

            {/* Meta Title with character counters */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Meta Title
              </label>
              <input
                type="text"
                {...register("meta_title")}
                onChange={(e) => {
                  setIsMetaTitleManual(true);
                  setValue("meta_title", e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-sm outline-none transition-all"
                placeholder="e.g., Beli Paracetamol 500mg"
              />
              {/* Dynamic counter */}
              <div className="text-right text-[10px] font-bold text-slate-400 font-mono mt-1">
                {watchedMetaTitle.length}/60
              </div>
            </div>

            {/* Meta Description with counters */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Meta Description
              </label>
              <textarea
                rows={4}
                {...register("meta_description")}
                onChange={(e) => {
                  setIsMetaDescManual(true);
                  setValue("meta_description", e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-sm outline-none transition-all resize-none leading-relaxed"
                placeholder="Deskripsi singkat untuk hasil pencarian Google..."
              />
              {/* Dynamic counter */}
              <div className="text-right text-[10px] font-bold text-slate-400 font-mono mt-1">
                {watchedMetaDescription.length}/160
              </div>
            </div>
          </div>

          {/* Visibility Checkbox card */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block mb-1">
              Visibility
            </span>
            
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("publish_portal")}
                className="w-5 h-5 rounded-lg border-slate-300 text-teal-600 focus:ring-teal-500/30 accent-teal-700 cursor-pointer"
              />
              <span className="text-sm font-bold text-slate-700">
                Publish on Pharmacy Portal
              </span>
            </label>
          </div>

        </div>

      </div>
    </form>

    {/* Quick Add Category Modal */}
    {showAddCatModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 relative">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                <Tag className="w-4 h-4 text-teal-600" />
              </div>
              <h3 className="font-outfit font-extrabold text-base text-slate-800">
                Tambah Kategori Cepat
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAddCatModal(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {catError && (
            <div className="p-3 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{catError}</span>
            </div>
          )}

          <form onSubmit={handleQuickCreateCategory} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Nama Kategori <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                autoFocus
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Vitamin Anak, Perawatan Kulit"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs font-semibold outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowAddCatModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSubmittingCat}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md disabled:opacity-50"
              >
                {isSubmittingCat ? (
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                <span>Simpan Kategori</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
