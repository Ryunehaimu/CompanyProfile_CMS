"use client";

import { useEffect, useState } from "react";
import {
  Product,
  ProductCategory,
  fetchAdminProducts,
  deleteAdminProduct,
  fetchAdminProductCategories,
  createAdminProductCategory,
  updateAdminProductCategory,
  deleteAdminProductCategory,
} from "@/lib/api";
import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  Image as ImageIcon,
  Search,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Tag,
  X,
  Save,
  Layers,
} from "lucide-react";

export default function AdminProductsList() {
  const [activeTab, setActiveTab] = useState<"products" | "categories">("products");

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchProductQuery, setSearchProductQuery] = useState("");

  // Categories state
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [searchCategoryQuery, setSearchCategoryQuery] = useState("");

  // Category Modal state
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    slug: "",
    description: "",
  });
  const [isSubmittingCategory, setIsSubmittingCategory] = useState(false);

  // Global Alerts
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    setLoadingProducts(true);
    try {
      const data = await fetchAdminProducts();
      setProducts(data);
    } catch (err: any) {
      setErrorMsg(err?.message || "Gagal mengambil data produk dari server.");
    } finally {
      setLoadingProducts(false);
    }
  };

  const loadCategories = async () => {
    setLoadingCategories(true);
    try {
      const data = await fetchAdminProductCategories();
      setCategories(data);
    } catch (err: any) {
      setErrorMsg(err?.message || "Gagal mengambil data kategori produk dari server.");
    } finally {
      setLoadingCategories(false);
    }
  };

  // Product Delete Handler
  const handleDeleteProduct = async (id: number, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus produk "${name}"?`)) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminProduct(id);
      setSuccessMsg(`Produk "${name}" berhasil dihapus.`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      loadCategories(); // Refresh product count in categories
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg(`Gagal menghapus produk "${name}". Koneksi bermasalah.`);
      setTimeout(() => setErrorMsg(""), 3500);
    }
  };

  // Category Modal Handlers
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCategoryForm({ name: "", slug: "", description: "" });
    setCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (cat: ProductCategory) => {
    setEditingCategory(cat);
    setCategoryForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || "",
    });
    setCategoryModalOpen(true);
  };

  const handleCloseCategoryModal = () => {
    setCategoryModalOpen(false);
    setEditingCategory(null);
    setCategoryForm({ name: "", slug: "", description: "" });
  };

  const handleCategoryNameChange = (name: string) => {
    const autoSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setCategoryForm((prev) => ({
      ...prev,
      name,
      slug: editingCategory ? prev.slug : autoSlug,
    }));
  };

  const handleSubmitCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      setErrorMsg("Nama kategori wajib diisi.");
      return;
    }

    setIsSubmittingCategory(true);
    setErrorMsg("");
    try {
      if (editingCategory) {
        await updateAdminProductCategory(editingCategory.id, categoryForm);
        setSuccessMsg(`Kategori "${categoryForm.name}" berhasil diperbarui.`);
      } else {
        await createAdminProductCategory(categoryForm);
        setSuccessMsg(`Kategori "${categoryForm.name}" berhasil ditambahkan.`);
      }
      handleCloseCategoryModal();
      await loadCategories();
      await loadProducts(); // Refresh products in case category name updated
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err: any) {
      setErrorMsg(err?.message || "Gagal menyimpan kategori produk.");
    } finally {
      setIsSubmittingCategory(false);
    }
  };

  const handleDeleteCategory = async (id: number, name: string, count: number = 0) => {
    const countWarning =
      count > 0
        ? `\n\nPerhatian: Terdapat ${count} produk yang sedang menggunakan kategori ini.`
        : "";
    if (
      !confirm(
        `Apakah Anda yakin ingin menghapus kategori "${name}"?${countWarning}`
      )
    )
      return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminProductCategory(id);
      setSuccessMsg(`Kategori "${name}" berhasil dihapus.`);
      setCategories((prev) => prev.filter((c) => c.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err: any) {
      setErrorMsg(err?.message || `Gagal menghapus kategori "${name}".`);
      setTimeout(() => setErrorMsg(""), 3500);
    }
  };

  // Filter products based on search query
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchProductQuery.toLowerCase()) ||
      (product.slug &&
        product.slug.toLowerCase().includes(searchProductQuery.toLowerCase())) ||
      (product.category &&
        product.category.toLowerCase().includes(searchProductQuery.toLowerCase()))
  );

  // Filter categories based on search query
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchCategoryQuery.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchCategoryQuery.toLowerCase()) ||
      (cat.description &&
        cat.description.toLowerCase().includes(searchCategoryQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            Katalog Produk &amp; Kategori
          </h1>
          <p className="text-slate-500 text-sm">
            Kelola katalog obat bebas, suplemen kesehatan, kategori produk, serta link marketplace Tokopedia &amp; Shopee.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleOpenAddCategory}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Tag className="w-3.5 h-3.5 text-teal-600" />
            <span>+ Kategori Baru</span>
          </button>

          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>+ Tambah Produk</span>
          </Link>
        </div>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          {errorMsg}
        </div>
      )}

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("products")}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "products"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Katalog Produk ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("categories")}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
            activeTab === "categories"
              ? "bg-teal-700 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Kelola Kategori ({categories.length})</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: PRODUCT CATALOG */}
      {/* ======================================================== */}
      {activeTab === "products" && (
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchProductQuery}
              onChange={(e) => setSearchProductQuery(e.target.value)}
              placeholder="Cari produk berdasarkan nama, kategori, atau slug..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 text-xs outline-none transition-all font-semibold shadow-sm placeholder-slate-400"
            />
          </div>

          {/* Products Table */}
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
            {loadingProducts ? (
              <div className="p-16 flex flex-col justify-center items-center gap-3">
                <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">
                  Memuat Katalog Produk...
                </span>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="p-12 text-center text-slate-400 text-sm font-medium">
                {searchProductQuery
                  ? `Tidak ada produk yang cocok dengan "${searchProductQuery}"`
                  : "Belum ada produk terdaftar. Klik '+ Tambah Produk' untuk menambahkan."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4 pl-6">Produk &amp; Nama</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Harga &amp; Stok</th>
                      <th className="p-4">Marketplace</th>
                      <th className="p-4 pr-6 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-650">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-slate-50/40 transition-colors group"
                      >
                        {/* Product Details (Image + Name) */}
                        <td className="p-4 pl-6 font-semibold text-slate-800">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-150 overflow-hidden relative shrink-0 shadow-sm flex items-center justify-center">
                              {product.image_url ? (
                                <img
                                  src={product.image_url}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <ImageIcon className="w-4 h-4 text-slate-300" />
                                </div>
                              )}
                            </div>

                            <div>
                              <span className="block font-outfit text-sm font-bold text-slate-850 leading-tight">
                                {product.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono font-medium">
                                /{product.slug}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4">
                          {product.category ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200/60">
                              <Tag className="w-3 h-3 text-teal-600" />
                              {product.category}
                            </span>
                          ) : (
                            <span className="text-slate-400 text-xs italic">Tanpa Kategori</span>
                          )}
                        </td>

                        {/* Price & Stock */}
                        <td className="p-4">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-slate-800 text-xs">
                              {product.price || "Rp 0"}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-md inline-block w-fit ${
                                product.stock_status === "Stok Menipis"
                                  ? "bg-amber-50 text-amber-700 border border-amber-200"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              }`}
                            >
                              {product.stock_status || "Tersedia"}
                            </span>
                          </div>
                        </td>

                        {/* Outbound Links */}
                        <td className="p-4">
                          <div className="flex flex-col gap-1 text-[11px]">
                            {product.tokopedia_url ? (
                              <a
                                href={product.tokopedia_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-teal-650 font-bold hover:underline inline-flex items-center gap-1 hover:text-teal-850 transition-colors"
                              >
                                <span>Tokopedia</span>
                                <ExternalLink className="w-2.5 h-2.5 text-teal-600" />
                              </a>
                            ) : (
                              <span className="text-slate-400 font-normal">Tokopedia: -</span>
                            )}

                            {product.shopee_url ? (
                              <a
                                href={product.shopee_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-600 font-bold hover:underline inline-flex items-center gap-1 hover:text-orange-800 transition-colors"
                              >
                                <span>Shopee</span>
                                <ExternalLink className="w-2.5 h-2.5 text-orange-500" />
                              </a>
                            ) : (
                              <span className="text-slate-400 font-normal">Shopee: -</span>
                            )}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/admin/products/${product.id}/edit`}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/40 hover:scale-105 active:scale-95 transition-all shadow-sm font-bold text-xs"
                              title="Edit Detail Produk"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product.id, product.name)}
                              className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/20 hover:scale-105 active:scale-95 transition-all shadow-sm"
                              title="Hapus Produk"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: CATEGORY MANAGEMENT */}
      {/* ======================================================== */}
      {activeTab === "categories" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Search Bar */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchCategoryQuery}
                onChange={(e) => setSearchCategoryQuery(e.target.value)}
                placeholder="Cari kategori produk..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 text-xs outline-none transition-all font-semibold shadow-sm placeholder-slate-400"
              />
            </div>

            <button
              type="button"
              onClick={handleOpenAddCategory}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Kategori Baru</span>
            </button>
          </div>

          {/* Categories Table */}
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
            {loadingCategories ? (
              <div className="p-16 flex flex-col justify-center items-center gap-3">
                <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">
                  Memuat Kategori Produk...
                </span>
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="p-12 text-center text-slate-400 text-sm font-medium">
                {searchCategoryQuery
                  ? `Tidak ada kategori yang cocok dengan "${searchCategoryQuery}"`
                  : "Belum ada kategori terdaftar. Klik 'Tambah Kategori Baru' untuk membuat."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4 pl-6">Nama Kategori</th>
                      <th className="p-4">Slug URL</th>
                      <th className="p-4">Deskripsi</th>
                      <th className="p-4 text-center">Jumlah Produk</th>
                      <th className="p-4 pr-6 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-650">
                    {filteredCategories.map((cat) => (
                      <tr
                        key={cat.id}
                        className="hover:bg-slate-50/40 transition-colors group"
                      >
                        {/* Name */}
                        <td className="p-4 pl-6 font-bold text-slate-800 flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-100">
                            <Tag className="w-4 h-4 text-teal-600" />
                          </div>
                          <div>
                            <span className="font-outfit font-bold text-sm text-slate-850 block">
                              {cat.name}
                            </span>
                          </div>
                        </td>

                        {/* Slug */}
                        <td className="p-4 font-mono text-xs text-teal-700 font-semibold">
                          <span className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200">
                            {cat.slug}
                          </span>
                        </td>

                        {/* Description */}
                        <td className="p-4 text-slate-500 max-w-sm truncate font-normal">
                          {cat.description || (
                            <span className="text-slate-400 italic">Tanpa deskripsi</span>
                          )}
                        </td>

                        {/* Product Count */}
                        <td className="p-4 text-center">
                          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200/60">
                            {cat.products_count ?? 0} Produk
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditCategory(cat)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/40 hover:scale-105 active:scale-95 transition-all shadow-sm font-bold text-xs"
                              title="Edit Kategori"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteCategory(cat.id, cat.name, cat.products_count ?? 0)
                              }
                              className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/20 hover:scale-105 active:scale-95 transition-all shadow-sm"
                              title="Hapus Kategori"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD / EDIT CATEGORY */}
      {/* ======================================================== */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                  <Tag className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-outfit font-extrabold text-lg text-slate-800">
                    {editingCategory ? "Edit Kategori Produk" : "Tambah Kategori Baru"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {editingCategory
                      ? "Perbarui nama, slug, atau deskripsi kategori."
                      : "Buat kategori baru untuk pengelompokan produk apotek."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseCategoryModal}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitCategory} className="space-y-4">
              {/* Category Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Nama Kategori <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => handleCategoryNameChange(e.target.value)}
                  placeholder="e.g. Suplemen Kesehatan, Vitamin Anak"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs font-semibold outline-none"
                />
              </div>

              {/* Category Slug */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Slug URL (Otomatis)
                </label>
                <input
                  type="text"
                  value={categoryForm.slug}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({ ...prev, slug: e.target.value }))
                  }
                  placeholder="e.g. suplemen-kesehatan"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-mono text-xs outline-none"
                />
              </div>

              {/* Category Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Deskripsi Kategori (Opsional)
                </label>
                <textarea
                  rows={3}
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Penjelasan singkat mengenai kelompok obat atau suplemen ini..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 text-xs outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleCloseCategoryModal}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingCategory}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50"
                >
                  {isSubmittingCategory ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{editingCategory ? "Simpan Perubahan" : "Tambah Kategori"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer hint */}
      <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200/60 text-xs text-slate-500 flex items-center gap-2.5 shadow-sm">
        <Sparkles className="w-4 h-4 text-teal-600 shrink-0 animate-pulse" />
        <span>
          Seluruh kategori yang dibuat di sini akan otomatis terhubung ke formulir produk dan filter katalog apotek publik.
        </span>
      </div>
    </div>
  );
}
