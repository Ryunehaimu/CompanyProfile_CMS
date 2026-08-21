"use client";

import { useState } from "react";
import { Product, ProductCategory } from "@/lib/api";
import { ExternalLink, Search, X, ShoppingBag, Tag } from "lucide-react";

interface PharmacyCatalogClientProps {
  initialProducts: Product[];
  initialCategories?: ProductCategory[];
  pageContent: any;
}

export default function PharmacyCatalogClient({
  initialProducts,
  initialCategories = [],
  pageContent,
}: PharmacyCatalogClientProps) {
  const [products] = useState<Product[]>(initialProducts);
  const [categories] = useState<ProductCategory[]>(initialCategories);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [sortOption, setSortOption] = useState<string>("rekomendasi");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Helper to parse price strings into numbers for sorting
  const parsePrice = (priceStr: string): number => {
    const clean = priceStr.replace(/[^0-9]/g, "");
    return parseInt(clean, 10) || 0;
  };

  // Helper to calculate product count for a given category name/slug
  const getCategoryProductCount = (catName: string, catSlug?: string): number => {
    return products.filter((p) => {
      if (p.publish_portal === false) return false;
      const pCat = (p.category || "").toLowerCase();
      return pCat === catName.toLowerCase() || (catSlug && pCat === catSlug.toLowerCase());
    }).length;
  };

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    // Basic publish check
    if (product.publish_portal === false) return false;

    // Search query check
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description || "").toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Category check
    if (activeCategory === "ALL") return true;
    const category = (product.category || "").toLowerCase();
    return category === activeCategory.toLowerCase();
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "rekomendasi") return 0; // Keep DB order

    const priceAStr = a.price || "Rp 0";
    const priceBStr = b.price || "Rp 0";
    const priceA = parsePrice(priceAStr);
    const priceB = parsePrice(priceBStr);

    if (sortOption === "price_asc") {
      return priceA - priceB;
    } else if (sortOption === "price_desc") {
      return priceB - priceA;
    }
    return 0;
  });

  const totalPublishedProducts = products.filter((p) => p.publish_portal !== false).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Side: Categories sidebar & Search */}
      <aside className="lg:col-span-3 space-y-4">
        {/* Search Input widget */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari obat atau suplemen..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 text-xs outline-none transition-all font-semibold shadow-sm placeholder-slate-400"
          />
        </div>

        {/* Categories Sidebar */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-bold text-sm text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2.5 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-teal-600" />
            Kategori Produk
          </h3>

          <nav className="flex flex-col gap-1.5 text-sm font-semibold">
            {/* All Products button */}
            <button
              onClick={() => setActiveCategory("ALL")}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all font-bold text-xs ${
                activeCategory === "ALL"
                  ? "bg-teal-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <span>Semua Produk</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                  activeCategory === "ALL"
                    ? "bg-teal-800/80 text-teal-100"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {totalPublishedProducts}
              </span>
            </button>

            {/* Dynamic categories from DB */}
            {categories.map((cat) => {
              const isActive = activeCategory.toLowerCase() === cat.name.toLowerCase();
              const count = getCategoryProductCount(cat.name, cat.slug);
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all font-bold text-xs ${
                    isActive
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono shrink-0 ml-2 ${
                      isActive
                        ? "bg-teal-800/80 text-teal-100"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Right Side: Grid of clinical products */}
      <section className="lg:col-span-9 space-y-6">
        {/* Catalog stats control panel */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between text-xs text-slate-500 font-semibold bg-white p-4 border border-slate-200 rounded-2xl shadow-sm">
          <span>Menampilkan {sortedProducts.length} produk</span>
          <div className="flex items-center gap-2">
            <span>Urutkan:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg outline-none font-bold text-slate-700 bg-slate-50 cursor-pointer"
            >
              <option value="rekomendasi">Rekomendasi</option>
              <option value="price_asc">Harga: Terendah ke Tertinggi</option>
              <option value="price_desc">Harga: Tertinggi ke Terendah</option>
            </select>
          </div>
        </div>

        {/* Catalog grid */}
        {sortedProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-450 text-sm font-medium">
            Tidak ada produk yang sesuai dengan filter atau pencarian Anda.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => {
              const price = product.price || "Rp 0";
              const category = product.category || "OBAT UMUM";
              const stockStatus = product.stock_status || "Tersedia";

              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group flex flex-col h-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-teal-500/30 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                >
                  {/* Image wrapper */}
                  <div className="relative h-48 w-full bg-slate-50 overflow-hidden border-b border-slate-100">
                    <img
                      src={product.image_url || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    
                    {/* Floating stock status tag */}
                    <span 
                      className={`absolute top-4 left-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-sm uppercase tracking-wider ${
                        stockStatus === "Tersedia"
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                          : "bg-amber-50 text-amber-600 border border-amber-200"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${stockStatus === "Tersedia" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {stockStatus}
                    </span>
                  </div>

                  {/* Card Content details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      {/* Product Category */}
                      <span className="text-[10px] block font-mono font-bold text-slate-400 tracking-wider">
                        {category}
                      </span>
                      
                      {/* Product Name */}
                      <h3 className="font-outfit font-extrabold text-lg text-slate-800 leading-tight group-hover:text-teal-700 transition-colors">
                        {product.name}
                      </h3>
                      
                      {/* Description snippet */}
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      {/* Price tag */}
                      <span className="block font-outfit font-extrabold text-base text-slate-800">
                        {price}
                      </span>

                      {/* Outbound buy buttons */}
                      <div className="flex gap-2">
                        {product.tokopedia_url ? (
                          <a
                            href={product.tokopedia_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 py-2 rounded-xl border border-teal-600 text-teal-650 hover:bg-teal-50/30 font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                          >
                            <span>Tokopedia</span>
                            <ExternalLink className="w-3 h-3 text-teal-600" />
                          </a>
                        ) : null}

                        {product.shopee_url ? (
                          <a
                            href={product.shopee_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 py-2 rounded-xl border border-orange-500 text-orange-600 hover:bg-orange-50/30 font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                          >
                            <span>Shopee</span>
                            <ExternalLink className="w-3 h-3 text-orange-500" />
                          </a>
                        ) : null}

                        {!product.tokopedia_url && !product.shopee_url ? (
                          <a
                            href={`https://wa.me/628983854000?text=${encodeURIComponent(`Halo Klinik Amelia Medica, saya ingin membeli produk: *${product.name}*.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-full py-2 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50 font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                          >
                            <span>Hubungi Admin</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (() => {
        const product = selectedProduct;
        const price = product.price || "Rp 0";
        const category = product.category || "OBAT UMUM";
        const stockStatus = product.stock_status || "Tersedia";

        return (
          <div 
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300"
            onClick={() => setSelectedProduct(null)}
          >
            <div 
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col relative transform transition-all duration-300 scale-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto flex-1">
                {/* Header Image */}
                <div className="relative h-64 md:h-80 w-full bg-slate-100 border-b border-slate-100">
                  <img
                    src={product.image_url || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                </div>

                {/* Details Section */}
                <div className="p-6 md:p-8 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Category Badge */}
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        {category}
                      </span>
                      {/* Stock Badge */}
                      <span 
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold border ${
                          stockStatus === "Tersedia"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-amber-50 text-amber-600 border-amber-200"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${stockStatus === "Tersedia" ? "bg-emerald-500" : "bg-amber-500"}`} />
                        {stockStatus}
                      </span>
                    </div>

                    <h2 className="font-outfit font-extrabold text-2xl md:text-3xl text-slate-800 leading-tight">
                      {product.name}
                    </h2>
                  </div>

                  <div className="border-t border-slate-100 pt-5 space-y-2">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      Deskripsi Produk
                    </span>
                    <p className="text-slate-650 text-sm leading-relaxed whitespace-pre-line font-medium">
                      {product.description || "Tidak ada deskripsi detail untuk produk ini."}
                    </p>
                  </div>

                  {/* Footer area inside modal */}
                  <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                        Harga Terbaik
                      </span>
                      <span className="font-outfit font-extrabold text-2xl text-slate-800">
                        {price}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
                      {product.tokopedia_url && (
                        <a
                          href={product.tokopedia_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-teal-700/10 hover:shadow-xl hover:shadow-teal-700/20 active:scale-[0.98] transform"
                        >
                          Tokopedia
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {product.shopee_url && (
                        <a
                          href={product.shopee_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 rounded-2xl bg-[#EE4D2D] hover:bg-[#d73f21] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/15 hover:shadow-xl hover:shadow-orange-500/25 active:scale-[0.98] transform"
                        >
                          Shopee
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {!product.tokopedia_url && !product.shopee_url && (
                        <a
                          href={`https://wa.me/628983854000?text=${encodeURIComponent(`Halo Klinik Amelia Medica, saya ingin membeli produk: *${product.name}*.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 rounded-2xl bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg active:scale-[0.98] transform"
                        >
                          Hubungi via WhatsApp
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        );
      })()}
    </div>
  );
}
