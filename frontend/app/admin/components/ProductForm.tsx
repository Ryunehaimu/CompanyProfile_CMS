import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Product, updateAdminProduct, createAdminProduct } from "@/lib/api";
import { AlertCircle, ArrowLeft, CheckCircle2, Globe, Image as ImageIcon, Link2, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
      category: initialProduct?.category || "PEREDA NYERI",
      stock_status: initialProduct?.stock_status || "Tersedia",
      meta_title: initialProduct?.meta_title || "",
      meta_description: initialProduct?.meta_description || "",
      publish_portal: initialProduct ? (initialProduct.publish_portal !== false) : true,
    },
  });

  // Watch fields in real-time
  const watchedName = watch("name");
  const watchedImageUrl = watch("image_url");
  const watchedMetaTitle = watch("meta_title") || "";
  const watchedMetaDescription = watch("meta_description") || "";

  // Auto-generate slug on name change (only for new products)
  useEffect(() => {
    if (!initialProduct && watchedName) {
      const generatedSlug = watchedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug, { shouldValidate: true });
    }
  }, [watchedName, initialProduct, setValue]);

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      if (initialProduct?.id) {
        await updateAdminProduct(initialProduct.id, data);
        setSubmitStatus({
          success: true,
          message: "Product records updated successfully in HealthLine database!",
        });
      } else {
        await createAdminProduct(data);
        setSubmitStatus({
          success: true,
          message: "New Dynamic Product catalog registered successfully!",
        });
        setTimeout(() => {
          router.push("/admin/products");
          router.refresh();
        }, 1500);
      }
      // Clear alert after 4 seconds
      setTimeout(() => setSubmitStatus(null), 4000);
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Failed to save product configurations. Connection error.",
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

            {/* Product Slug */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Product Slug
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xs text-slate-400 font-mono font-bold select-none">
                  /products/
                </span>
                <input
                  type="text"
                  {...register("slug", {
                    required: "Product slug is required.",
                    pattern: {
                      value: /^[a-z0-9-_]+$/,
                      message: "Slug can only contain lowercase letters, numbers, hyphens, and underscores."
                    }
                  })}
                  className="w-full pl-24 pr-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-mono font-medium outline-none text-xs transition-all"
                  placeholder="advanced-omega-3-supplement"
                />
              </div>
              {errors.slug && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.slug.message}
                </span>
              )}
              <p className="text-[10px] text-slate-400 font-medium">
                Unique identifier used in the public routing URL. Keep it descriptive, lowercase, and hyphens-only.
              </p>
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

            {/* Image URL input with side-by-side thumbnail frame! */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Image URL
              </label>
              <div className="flex gap-4 items-start">
                <input
                  type="text"
                  {...register("image_url")}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 transition-all outline-none text-sm"
                  placeholder="https://example.com/images/omega3.jpg"
                />
                
                {/* Dynamically Hydrated Side-by-Side Thumbnail box! */}
                <div className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-200 shadow-sm overflow-hidden flex items-center justify-center shrink-0">
                  {watchedImageUrl ? (
                    <img
                      src={watchedImageUrl}
                      alt="Thumbnail preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback simple avatar placeholder if error loading url
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1559087867-ce4c91325525?q=80&w=100";
                      }}
                    />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-slate-300" />
                  )}
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">
                Provide a direct URL to the high-resolution product image.
              </p>
            </div>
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
                  Product Price
                </label>
                <input
                  type="text"
                  {...register("price", {
                    required: "Product price is required.",
                  })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-semibold outline-none text-sm"
                  placeholder="e.g. Rp 35.000"
                />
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
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Product Category
              </label>
              <select
                {...register("category")}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-850 font-semibold outline-none text-sm bg-white"
              >
                <option value="PEREDA NYERI">Pereda Nyeri</option>
                <option value="BATUK & PILEK">Batuk &amp; Pilek</option>
                <option value="SUPLEMEN KESEHATAN">Suplemen Kesehatan</option>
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
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-teal-600" />
              SEO Settings
            </h3>

            {/* Meta Title with character counters */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Meta Title
              </label>
              <input
                type="text"
                {...register("meta_title", {
                  maxLength: { value: 60, message: "Exceeds recommended 60 characters limit." },
                })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-sm outline-none transition-all"
                placeholder="e.g., Buy Advanced Omega-3"
              />
              {/* Dynamic counter */}
              <div className="text-right text-[10px] font-bold text-slate-400 font-mono mt-1">
                {watchedMetaTitle.length}/60
              </div>
              {errors.meta_title && (
                <span className="text-xs text-amber-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.meta_title.message}
                </span>
              )}
            </div>

            {/* Meta Description with counters */}
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Meta Description
              </label>
              <textarea
                rows={4}
                {...register("meta_description", {
                  maxLength: { value: 160, message: "Exceeds recommended 160 characters limit." },
                })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-sm outline-none transition-all resize-none leading-relaxed"
                placeholder="Brief description for search engine results..."
              />
              {/* Dynamic counter */}
              <div className="text-right text-[10px] font-bold text-slate-400 font-mono mt-1">
                {watchedMetaDescription.length}/160
              </div>
              {errors.meta_description && (
                <span className="text-xs text-amber-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.meta_description.message}
                </span>
              )}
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
  );
}
