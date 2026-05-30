"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Props {
  pageId: number | string;
}

export default function EditPageFooter({ pageId }: Props) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if the admin token exists in localStorage
    const token = localStorage.getItem("admin_token");
    if (token) {
      setIsAdmin(true);
    }
  }, []);

  // Do not render anything if the user is not logged in as admin
  if (!isAdmin) {
    return null;
  }

  return (
    <footer className="mt-16 border-t border-slate-200 pt-10">
      <div className="p-8 rounded-3xl bg-gradient-to-r from-teal-800 to-brand-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-medical border border-teal-900/50">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <h3 className="text-xl font-bold font-outfit text-white mb-2">Want to manage this content?</h3>
          <p className="text-teal-100 text-sm max-w-lg">This page is fully powered by our custom headless API. Click the dashboard link to instantly update descriptions, content, and SEO metadata fields.</p>
        </div>
        <Link href={`/admin/pages/${pageId}/edit`} className="relative z-10 px-6 py-3 rounded-xl bg-white hover:bg-teal-50 text-teal-950 hover:scale-105 active:scale-95 transition-all shadow-md font-bold text-sm whitespace-nowrap">
          Edit Page SEO
        </Link>
      </div>
    </footer>
  );
}
