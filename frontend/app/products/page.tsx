import { Product, fetchPublicProducts, fetchPublicPage } from "@/lib/api";
import { ExternalLink, Search, Sparkles } from "lucide-react";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await fetchPublicPage("products");
    return {
      title: page.meta_title || "Over-the-Counter Products | HealthLine Pro Pharmacy",
      description: page.meta_description || "Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements.",
    };
  } catch (error) {
    return {
      title: "Over-the-Counter Products | HealthLine Pro Pharmacy",
      description: "Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements.",
    };
  }
}

// Mock mapping for additional clinical parameters shown in Image 3 mockup
const PRODUCT_DETAILS_MAP: Record<string, { price: string; category: string; stockStatus: "In Stock" | "Low Stock" }> = {
  "ibuprofen-400mg": {
    price: "Rp 35.000",
    category: "PAIN RELIEF",
    stockStatus: "In Stock"
  },
  "cough-suppressant-syrup": {
    price: "Rp 55.000",
    category: "COLD & FLU",
    stockStatus: "In Stock"
  },
  "vitamin-c-1000mg": {
    price: "Rp 120.000",
    category: "SUPPLEMENTS",
    stockStatus: "In Stock"
  },
  "omega-3-fish-oil": {
    price: "Rp 215.000",
    category: "SUPPLEMENTS",
    stockStatus: "Low Stock"
  },
  "paracetamol-500mg": {
    price: "Rp 15.000",
    category: "PAIN RELIEF",
    stockStatus: "In Stock"
  },
  "nasal-decongestant-spray": {
    price: "Rp 85.000",
    category: "COLD & FLU",
    stockStatus: "In Stock"
  }
};

export default async function PharmacyCatalogPage() {
  let products: Product[] = [];
  let pageContent = null;
  let errorMsg = "";

  try {
    products = await fetchPublicProducts();
    pageContent = await fetchPublicPage("products");
  } catch (err) {
    errorMsg = "Unable to fetch pharmacy catalog. Please check Laravel API.";
  }

  return (
    <div className="py-6">
      
      {/* Catalog Title and Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold font-outfit text-slate-800 tracking-tight mb-3">
          {pageContent?.title || "Over-the-Counter Products"}
        </h1>
        <p className="text-slate-500 text-sm max-w-3xl leading-relaxed">
          {pageContent?.content || "Browse our carefully curated selection of safe, reliable, and clinically approved over-the-counter medications and health supplements. Available for immediate purchase."}
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 mb-8 rounded-xl border border-red-500/20 bg-red-950/10 text-red-500 text-sm text-center">
          {errorMsg}
        </div>
      )}

      {/* Split Grid Layout (Left: Categories sidebar, Right: Product Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Categories sidebar (Image 3 Mockup) */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-outfit font-bold text-sm text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2.5">
              Categories
            </h3>
            
            <nav className="flex flex-col gap-1.5 text-sm font-semibold">
              <button className="w-full text-left px-4 py-2.5 rounded-xl bg-teal-700 text-white font-bold transition-all shadow-sm">
                All Products
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors">
                Pain Relief
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors">
                Cold & Flu
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors">
                Supplements
              </button>
            </nav>
          </div>
        </aside>

        {/* Right Side: Grid of clinical products (Image 3 Mockup) */}
        <section className="lg:col-span-9 space-y-6">
          {/* Catalog stats control panel */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold bg-white p-4 border border-slate-200 rounded-2xl shadow-sm">
            <span>Showing {products.length} products</span>
            <div className="flex items-center gap-2">
              <span>Sort by:</span>
              <select className="px-3 py-1.5 border border-slate-200 rounded-lg outline-none font-bold text-slate-700 bg-slate-50">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Catalog grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products
              .filter((product) => product.publish_portal !== false)
              .map((product) => {
                const price = product.price || PRODUCT_DETAILS_MAP[product.slug]?.price || "Rp 25.000";
                const category = PRODUCT_DETAILS_MAP[product.slug]?.category || "GENERAL MEDICINE";
                const stockStatus = product.stock_status || PRODUCT_DETAILS_MAP[product.slug]?.stockStatus || "In Stock";

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col h-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-teal-500/30 transition-all duration-300 transform hover:-translate-y-1"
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
                          stockStatus === "In Stock"
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                            : "bg-amber-50 text-amber-600 border border-amber-200"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${stockStatus === "In Stock" ? "bg-emerald-500" : "bg-amber-500"}`} />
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

                        {/* External Tokopedia buy button */}
                        <a
                          href={product.tokopedia_url || "https://www.tokopedia.com"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 rounded-xl border border-teal-600 text-teal-600 hover:bg-teal-50/50 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm group-hover:bg-teal-600 group-hover:text-white group-hover:border-transparent"
                        >
                          Buy on Tokopedia
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>

      </div>
    </div>
  );
}
