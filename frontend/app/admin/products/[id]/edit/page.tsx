"use client";

import { useEffect, useState } from "react";
import { fetchAdminProduct, Product } from "@/lib/api";
import ProductForm from "@/app/admin/components/ProductForm";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditProductAdmin() {
  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchAdminProduct(id);
        setProduct(data);
      } catch (err) {
        setErrorMsg(`Could not load product ID "${id}" from the database. Please ensure the API is online or return to products view.`);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="py-16 flex flex-col justify-center items-center gap-3">
        <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono">Loading Product Data...</span>
      </div>
    );
  }

  if (errorMsg || !product) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-12 h-12 rounded-full bg-red-950/30 border border-red-500/30 flex items-center justify-center">
          <AlertCircle className="w-6 h-6 text-red-400" />
        </div>
        <h2 className="text-xl font-bold font-outfit text-slate-800">Load Error</h2>
        <p className="text-slate-500 max-w-md text-sm">{errorMsg}</p>
        <Link
          href="/admin/products"
          className="mt-2 px-5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-colors shadow-sm"
        >
          Return to Products List
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ProductForm initialProduct={product} />
    </div>
  );
}

