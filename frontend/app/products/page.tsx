import { Product, ProductCategory, fetchPublicProducts, fetchPublicProductCategories, fetchPublicPage } from "@/lib/api";
import { Metadata } from "next";
import PharmacyCatalogClient from "./PharmacyCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await fetchPublicPage("products");
    return {
      title: page.meta_title || "Produk Apotek Online | Klinik Amelia Medica",
      description: page.meta_description || "Jelajahi pilihan obat bebas dan suplemen kesehatan kami yang dikurasi secara cermat, aman, tepercaya, dan disetujui secara klinis.",
    };
  } catch (error) {
    return {
      title: "Produk Apotek Online | Klinik Amelia Medica",
      description: "Jelajahi pilihan obat bebas dan suplemen kesehatan kami yang dikurasi secara cermat, aman, tepercaya, dan disetujui secara klinis.",
    };
  }
}

export default async function PharmacyCatalogPage() {
  let products: Product[] = [];
  let categories: ProductCategory[] = [];
  let pageContent: any = null;
  let errorMsg = "";

  try {
    const [prodsData, catsData, pageData] = await Promise.all([
      fetchPublicProducts(),
      fetchPublicProductCategories(),
      fetchPublicPage("products"),
    ]);
    products = prodsData;
    categories = catsData;
    pageContent = pageData;
  } catch (err) {
    errorMsg = "Gagal memuat katalog apotek. Silakan periksa koneksi atau API Laravel Anda.";
  }

  return (
    <div className="py-6">
      
      {/* Catalog Title and Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold font-outfit text-slate-800 tracking-tight mb-3">
          {pageContent?.title || "Produk Apotek Bebas"}
        </h1>
        <p className="text-slate-500 text-sm max-w-3xl leading-relaxed">
          {pageContent?.content || "Jelajahi pilihan obat bebas dan suplemen kesehatan kami yang dikurasi secara cermat, aman, tepercaya, dan disetujui secara klinis. Tersedia untuk pembelian langsung."}
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 mb-8 rounded-xl border border-red-500/20 bg-red-950/10 text-red-500 text-sm text-center">
          {errorMsg}
        </div>
      )}

      {/* Render the interactive Client component */}
      <PharmacyCatalogClient
        initialProducts={products}
        initialCategories={categories}
        pageContent={pageContent}
      />
      
    </div>
  );
}
