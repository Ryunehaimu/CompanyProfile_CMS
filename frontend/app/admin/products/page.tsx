"use client";

import { useEffect, useState } from "react";
import { Product, fetchAdminProducts, deleteAdminProduct } from "@/lib/api";
import Link from "next/link";
import { Edit3, ExternalLink, Image as ImageIcon, Search, Sparkles, Plus, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

export default function AdminProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await fetchAdminProducts();
      setProducts(data);
    } catch (err: any) {
      setErrorMsg(err?.message || "Unable to retrieve products from the database.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete the product "${name}"? This will immediately remove it from the catalog!`)) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminProduct(id);
      setSuccessMsg(`Product "${name}" was successfully deleted.`);
      setProducts(prev => prev.filter(p => p.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg(`Failed to delete product "${name}". Server connection issue.`);
      setTimeout(() => setErrorMsg(""), 3500);
    }
  };

  // Filter products based on search query
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.slug && product.slug.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            Manage Products
          </h1>
          <p className="text-slate-500 text-sm">
            Configure enterprise catalog items, custom sales pathways, and Tokopedia redirections.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create New Product
        </Link>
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

      {/* Real-time Search input */}
      <div className="relative max-w-md w-full">
        <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products by name or slug..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 text-xs outline-none transition-all font-semibold shadow-sm placeholder-slate-400"
        />
      </div>

      {/* Products Grid / Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-16 flex flex-col justify-center items-center gap-3">
            <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Syncing Catalog...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-slate-450 text-sm font-medium">
            {searchQuery ? `No products found matching "${searchQuery}"` : "No products registered yet."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Product details</th>
                  <th className="p-4">Outbound Links</th>
                  <th className="p-4">SEO Meta Title</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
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
                        {/* Image Thumbnail */}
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
                    
                    {/* Meta Title */}
                    <td className="p-4 text-slate-500 truncate max-w-xs font-normal">
                      {product.meta_title || <span className="text-slate-400 font-mono text-[10px] italic">(Unspecified - Auto Fallback)</span>}
                    </td>
                    
                    {/* Actions Trigger */}
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/40 hover:scale-105 active:scale-95 transition-all shadow-sm font-bold text-xs"
                          title="Edit Product Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/20 hover:scale-105 active:scale-95 transition-all shadow-sm"
                          title="Delete Product"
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

      {/* Footer hint */}
      <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200/60 text-xs text-slate-500 flex items-center gap-2.5 shadow-sm">
        <Sparkles className="w-4 h-4 text-teal-600 shrink-0 animate-pulse" />
        <span>Clicking products in the public site routes will immediately trigger outbound Tokopedia redirects. Configure their URLs here.</span>
      </div>
    </div>
  );
}

