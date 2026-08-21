"use client";

import { useEffect, useState } from "react";
import { Page, fetchAdminPages, deleteAdminPage } from "@/lib/api";
import Link from "next/link";
import { Edit3, Eye, FileText, Globe, Search, Sparkles, Plus, Trash2, Building2 } from "lucide-react";

export default function AdminPagesList() {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await fetchAdminPages();
      setPages(data);
    } catch (err: any) {
      setErrorMsg(err?.message || "Unable to retrieve CMS pages from the Laravel database.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Are you sure you want to delete the dynamic page "${title}"? This will immediately remove the route from the live public site!`)) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminPage(id);
      setSuccessMsg(`CMS Page "${title}" was successfully deleted.`);
      setPages(prev => prev.filter(p => p.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg(`Failed to delete page "${title}". Connection issue.`);
      setTimeout(() => setErrorMsg(""), 3500);
    }
  };

  // Filter pages based on search query
  const filteredPages = pages.filter(
    (page) =>
      page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
            Manage Pages
          </h1>
          <p className="text-slate-500 text-sm">
            Overview of dynamic routing and search engine optimization parameters.
          </p>
        </div>
        
        <Link
          href="/admin/pages/new"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create New Page
        </Link>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
          <Sparkles className="w-5 h-5 shrink-0 text-emerald-600" />
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold flex items-center gap-2 shadow-sm animate-fade-in">
          <Trash2 className="w-5 h-5 shrink-0 text-red-600" />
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
          placeholder="Search pages by title or slug..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 text-xs outline-none transition-all font-semibold shadow-sm placeholder-slate-400"
        />
      </div>

      {/* Pages Table Grid */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-16 flex flex-col justify-center items-center gap-3">
            <span className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Syncing Active Pages...</span>
          </div>
        ) : filteredPages.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm font-medium">
            {searchQuery ? `No pages found matching "${searchQuery}"` : "No dynamic pages registered yet. Click 'Create New Page' to add one."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 pl-6">Title</th>
                  <th className="p-4">Dynamic Route Slug</th>
                  <th className="p-4">SEO Meta Title</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-600">
                {filteredPages.map((page) => (
                  <tr 
                    key={page.id} 
                    className="hover:bg-slate-50/40 transition-colors group"
                  >
                    <td className="p-4 pl-6 font-outfit text-sm font-bold text-slate-800 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-55/10 flex items-center justify-center border border-teal-100/50 shrink-0 shadow-sm bg-teal-50/50">
                        <FileText className="w-4 h-4 text-teal-600" />
                      </div>
                      {page.title}
                    </td>
                    <td className="p-4 font-sans text-xs">
                      {page.slug === "home" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">
                          <Sparkles className="w-3 h-3 text-emerald-600" />
                          / (Beranda Utama)
                        </span>
                      ) : page.slug === "company-profile" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 font-mono">
                          <Building2 className="w-3 h-3 text-teal-600" />
                          /company-profile (Profil Klinik)
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/60 font-mono">
                          /{page.slug}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-slate-500 truncate max-w-xs font-normal">
                      {page.meta_title || <span className="text-slate-400 font-mono text-[10px] italic">Unspecified (Auto Fallback)</span>}
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* View Public Route */}
                        <Link
                          href={page.slug === "home" ? "/" : `/${page.slug}`}
                          target="_blank"
                          className="p-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200/20 hover:scale-105 active:scale-95 transition-all shadow-sm"
                          title="View Live Public Page"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        
                        {/* Edit Admin Controller Form */}
                        <Link
                          href={`/admin/pages/${page.id}/edit`}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/40 hover:scale-105 active:scale-95 transition-all shadow-sm font-bold text-xs"
                          title="Edit SEO Configurations"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </Link>
 
                        {/* Delete Action */}
                        <button
                          onClick={() => handleDelete(page.id, page.title)}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/20 hover:scale-105 active:scale-95 transition-all shadow-sm"
                          title="Delete Dynamic Page"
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
 
      {/* Helper alert block */}
      <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200/60 text-xs text-slate-500 flex items-center gap-2.5">
        <Sparkles className="w-4 h-4 text-teal-600 shrink-0 animate-pulse" />
        <span>Each dynamic public page uses Next.js server actions / fetches to optimize load times and serves optimized SEO configurations.</span>
      </div>
    </div>
  );
}
