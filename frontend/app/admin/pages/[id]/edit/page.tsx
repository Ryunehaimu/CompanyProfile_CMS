"use client";

import { useEffect, useState } from "react";
import { fetchAdminPage, Page } from "@/lib/api";
import PageForm from "@/app/admin/components/PageForm";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EditPageAdmin() {
  const params = useParams();
  const id = params?.id as string;
  
  const [page, setPage] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadPage = async () => {
      try {
        setLoading(true);
        const data = await fetchAdminPage(id);
        setPage(data);
      } catch (err) {
        setErrorMsg(`Could not load page ID "${id}" from the CMS database. Please ensure the API is running or return to pages view.`);
      } finally {
        setLoading(false);
      }
    };

    loadPage();
  }, [id]);

  if (loading) {
    return (
      <div className="py-16 flex flex-col justify-center items-center gap-3">
        <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono">Loading Page Data...</span>
      </div>
    );
  }

  if (errorMsg || !page) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-12 h-12 rounded-full bg-red-950/30 border border-red-500/30 flex items-center justify-center">
          <AlertCircle className="w-6 h-6 text-red-400" />
        </div>
        <h2 className="text-xl font-bold font-outfit text-white">Load Error</h2>
        <p className="text-gray-400 max-w-md text-sm">{errorMsg}</p>
        <Link
          href="/admin/pages"
          className="mt-2 px-5 py-2 rounded-xl bg-zinc-900 border border-dark-border text-sm font-semibold text-gray-300 hover:text-white transition-colors"
        >
          Return to Pages List
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageForm initialPage={page} />
    </div>
  );
}

