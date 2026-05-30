import Link from "next/link";
import { ArrowRight, FileText, Activity, Layers, Database, ShieldCheck, Sparkles } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 mb-2 tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-slate-500 text-sm">
          Monitor your corporate profile, modify dynamic routes, and regulate SEO metadata parameters.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total CMS Pages */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Total CMS Pages</span>
            <span className="text-3xl font-extrabold text-slate-800 font-outfit mt-1 block">4</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100/50 flex items-center justify-center">
            <FileText className="w-6 h-6 text-teal-600" />
          </div>
        </div>

        {/* Total Catalog Products */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Total Catalog Products</span>
            <span className="text-3xl font-extrabold text-slate-800 font-outfit mt-1 block">6</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100/50 flex items-center justify-center">
            <Layers className="w-6 h-6 text-amber-600" />
          </div>
        </div>

        {/* System Security */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all duration-300">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">System Security</span>
            <span className="text-xs font-extrabold text-emerald-600 font-mono mt-2 block flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100/50">
              <ShieldCheck className="w-3.5 h-3.5" /> SANCTUM ACTIVE
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100/50 flex items-center justify-center">
            <Activity className="w-6 h-6 text-emerald-600 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main details or actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        {/* Core Actions Card */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
          <h3 className="font-outfit font-bold text-lg text-slate-850 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-600 shrink-0" />
            Content Management Actions
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed">Update landing routes and pages (About Us, Services, Company Profile) or manage external sales link channels.</p>
          <div className="pt-2">
            <Link
              href="/admin/pages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold shadow-sm transition-all hover:shadow hover:scale-[1.02] active:scale-[0.98] group"
            >
              Configure SEO Pages
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* System Stack Info Card */}
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
          <h3 className="font-outfit font-bold text-lg text-slate-850 flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-500 shrink-0" /> API Database Health
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-500 border-b border-slate-50 pb-2">
              <span>Database Connection</span>
              <span className="text-slate-800 font-semibold font-mono text-xs">MySQL (cms_company_profile)</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 border-b border-slate-50 pb-2">
              <span>Backend Controller</span>
              <span className="text-slate-800 font-semibold font-mono text-xs">Laravel Eloquent Rest API</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Static Rendering Mode</span>
              <span className="text-teal-650 font-bold bg-teal-50/50 text-teal-700 px-2 py-0.5 rounded border border-teal-100/50 text-xs">ISR / SSR Enabled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
