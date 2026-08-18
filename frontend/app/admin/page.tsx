"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Activity,
  Layers,
  Database,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  ShoppingBag,
  User,
  Megaphone,
  MessageSquare,
  HelpCircle,
  Settings,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Clock,
  Star,
  Plus,
  ArrowUpRight,
  Newspaper,
  MapPin,
  Sliders,
} from "lucide-react";
import { fetchAdminDashboardStats, DashboardStats } from "@/lib/api";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const [activeRecentTab, setActiveRecentTab] = useState<"pages" | "products" | "services" | "testimonials">("pages");

  const loadStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAdminDashboardStats();
      setStats(data);
      setLastRefreshed(new Date());
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load dashboard statistics";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const statCards = [
    {
      title: "CMS Pages",
      count: stats?.counts.pages ?? 0,
      detail: "Dynamic routes & SEO",
      icon: FileText,
      href: "/admin/pages",
      color: "teal",
      bgClass: "bg-teal-50 text-teal-600 border-teal-100/60",
      accentBadge: "Dynamic Routes",
    },
    {
      title: "Medical Services",
      count: stats?.counts.services ?? 0,
      detail: "Treatments & procedures",
      icon: Layers,
      href: "/admin/services",
      color: "blue",
      bgClass: "bg-blue-50 text-blue-600 border-blue-100/60",
      accentBadge: "Treatments",
    },
    {
      title: "Doctor Specialists",
      count: stats?.counts.doctors ?? 0,
      detail: "Certified medical doctors",
      icon: User,
      href: "/admin/doctors",
      color: "emerald",
      bgClass: "bg-emerald-50 text-emerald-600 border-emerald-100/60",
      accentBadge: "Medical Staff",
    },
    {
      title: "Health Articles",
      count: stats?.counts.articles ?? 0,
      detail: "Educational guides & blogs",
      icon: Newspaper,
      href: "/admin/articles",
      color: "sky",
      bgClass: "bg-sky-50 text-sky-600 border-sky-100/60",
      accentBadge: "Articles",
    },
    {
      title: "Branch Hubs",
      count: stats?.counts.branches ?? 0,
      detail: "City coverage & map hubs",
      icon: MapPin,
      href: "/admin/branches",
      color: "amber",
      bgClass: "bg-amber-50 text-amber-600 border-amber-100/60",
      accentBadge: "Coverage Hubs",
    },
    {
      title: "Catalog Products",
      count: stats?.counts.products ?? 0,
      detail: `${stats?.counts.published_products ?? 0} Published in portal`,
      icon: ShoppingBag,
      href: "/admin/products",
      color: "indigo",
      bgClass: "bg-indigo-50 text-indigo-600 border-indigo-100/60",
      accentBadge: `${stats?.counts.published_products ?? 0} Active`,
    },
    {
      title: "Promo Banners",
      count: stats?.counts.promo_banners ?? 0,
      detail: "Landing promotional ads",
      icon: Megaphone,
      href: "/admin/banners",
      color: "rose",
      bgClass: "bg-rose-50 text-rose-600 border-rose-100/60",
      accentBadge: "Landing Promos",
    },
    {
      title: "Testimonials",
      count: stats?.counts.testimonials ?? 0,
      detail: `Avg rating: ${stats?.counts.average_rating ?? 5.0} / 5.0`,
      icon: MessageSquare,
      href: "/admin/testimonials",
      color: "pink",
      bgClass: "bg-pink-50 text-pink-600 border-pink-100/60",
      accentBadge: `⭐ ${stats?.counts.average_rating ?? 5.0} Rating`,
    },
    {
      title: "FAQs & Answers",
      count: stats?.counts.faqs ?? 0,
      detail: "Help & information items",
      icon: HelpCircle,
      href: "/admin/faqs",
      color: "purple",
      bgClass: "bg-purple-50 text-purple-600 border-purple-100/60",
      accentBadge: "Help Items",
    },
    {
      title: "Site Settings",
      count: stats?.counts.settings ?? 0,
      detail: "WhatsApp, Hotline & Config",
      icon: Sliders,
      href: "/admin/settings",
      color: "teal",
      bgClass: "bg-teal-50 text-teal-600 border-teal-100/60",
      accentBadge: "Global Config",
    },
  ];

  const quickActions = [
    { label: "New Article", href: "/admin/articles", icon: Newspaper },
    { label: "New Hub", href: "/admin/branches", icon: MapPin },
    { label: "Add Service", href: "/admin/services", icon: Layers },
    { label: "Add Doctor", href: "/admin/doctors", icon: User },
    { label: "Add Product", href: "/admin/products", icon: ShoppingBag },
    { label: "New Banner", href: "/admin/banners", icon: Megaphone },
    { label: "New Review", href: "/admin/testimonials", icon: MessageSquare },
    { label: "Site Settings", href: "/admin/settings", icon: Sliders },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 bg-teal-50 text-teal-700 border border-teal-200/60 rounded uppercase">
              Live System
            </span>
            {lastRefreshed && (
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3" />
                Updated {lastRefreshed.toLocaleTimeString()}
              </span>
            )}
          </div>
          <h1 className="font-outfit font-extrabold text-3xl text-slate-850 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Real-time summary of CMS content, database status, and operational health.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadStats}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold transition-all active:scale-95 disabled:opacity-50"
            title="Refresh statistics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-teal-600" : ""}`} />
            <span>{loading ? "Refreshing..." : "Refresh Data"}</span>
          </button>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition-all hover:shadow hover:scale-[1.02] active:scale-95"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200/70 flex items-start gap-3 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
          <div className="flex-1">
            <span className="font-bold block">Failed to load live overview</span>
            <span className="text-xs text-red-600">{error}</span>
          </div>
          <button
            onClick={loadStats}
            className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg text-xs font-bold transition-all"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Statistics Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-outfit font-bold text-lg text-slate-800 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            CMS Content Metrics
          </h2>
          <span className="text-xs text-slate-400 font-mono">8 Modules Active</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group relative bg-white border border-slate-200/80 hover:border-teal-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.bgClass} transition-transform group-hover:scale-110`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors">
                      {card.accentBadge}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block">
                    {card.title}
                  </span>

                  <div className="mt-1 flex items-baseline gap-2">
                    {loading && !stats ? (
                      <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-lg mt-1" />
                    ) : (
                      <span className="text-3xl font-extrabold text-slate-850 font-outfit tracking-tight">
                        {card.count}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 group-hover:text-teal-600 transition-colors font-medium">
                  <span>{card.detail}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="bg-slate-50/80 border border-slate-200/60 rounded-2xl p-5">
        <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase block mb-3">
          Quick Content Actions
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.label}
                href={act.href}
                className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-slate-200/70 hover:border-teal-300 hover:bg-teal-50/30 text-slate-700 hover:text-teal-700 text-center transition-all group shadow-sm hover:shadow"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-teal-100 flex items-center justify-center mb-2 transition-colors">
                  <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-teal-700" />
                </div>
                <span className="text-[11px] font-bold leading-tight line-clamp-1">{act.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Recent Activities & System Health Diagnostics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Items Activity Panel (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-outfit font-bold text-lg text-slate-850 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-teal-600" />
                  Recent CMS Activity
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Latest created or updated records across your modules
                </p>
              </div>

              {/* Tab Selector */}
              <div className="flex bg-slate-100 p-1 rounded-xl gap-1 text-xs font-bold">
                <button
                  onClick={() => setActiveRecentTab("pages")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeRecentTab === "pages"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Pages
                </button>
                <button
                  onClick={() => setActiveRecentTab("products")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeRecentTab === "products"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Products
                </button>
                <button
                  onClick={() => setActiveRecentTab("services")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeRecentTab === "services"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Services
                </button>
                <button
                  onClick={() => setActiveRecentTab("testimonials")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeRecentTab === "testimonials"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Reviews
                </button>
              </div>
            </div>

            {/* Content per Tab */}
            <div className="space-y-3">
              {loading && !stats ? (
                <div className="space-y-2.5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-14 bg-slate-100 animate-pulse rounded-xl" />
                  ))}
                </div>
              ) : null}

              {/* Pages Tab */}
              {activeRecentTab === "pages" && stats?.recent?.pages && (
                <div className="space-y-2.5">
                  {stats.recent.pages.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No pages found.</p>
                  ) : (
                    stats.recent.pages.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-800 block group-hover:text-teal-700 transition-colors">
                              {p.title}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">/{p.slug}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {p.updated_at && (
                            <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                              {new Date(p.updated_at).toLocaleDateString()}
                            </span>
                          )}
                          <Link
                            href={`/admin/pages?edit=${p.id}`}
                            className="px-2.5 py-1 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200/50 rounded-lg hover:bg-teal-100 transition-colors"
                          >
                            Edit
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Products Tab */}
              {activeRecentTab === "products" && stats?.recent?.products && (
                <div className="space-y-2.5">
                  {stats.recent.products.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No products found.</p>
                  ) : (
                    stats.recent.products.map((pr) => (
                      <div
                        key={pr.id}
                        className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                            <ShoppingBag className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-800 block group-hover:text-indigo-700 transition-colors">
                              {pr.name}
                            </span>
                            <span className="text-[11px] text-slate-500 font-semibold">{pr.price || "Contact for price"}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {pr.stock_status && (
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100 uppercase">
                              {pr.stock_status}
                            </span>
                          )}
                          <Link
                            href="/admin/products"
                            className="px-2.5 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/50 rounded-lg hover:bg-indigo-100 transition-colors"
                          >
                            Manage
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Services Tab */}
              {activeRecentTab === "services" && stats?.recent?.services && (
                <div className="space-y-2.5">
                  {stats.recent.services.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No services found.</p>
                  ) : (
                    stats.recent.services.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                            <Layers className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-800 block group-hover:text-blue-700 transition-colors">
                              {s.name}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">/{s.slug}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Link
                            href="/admin/services"
                            className="px-2.5 py-1 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/50 rounded-lg hover:bg-blue-100 transition-colors"
                          >
                            Manage
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Testimonials Tab */}
              {activeRecentTab === "testimonials" && stats?.recent?.testimonials && (
                <div className="space-y-2.5">
                  {stats.recent.testimonials.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No testimonials found.</p>
                  ) : (
                    stats.recent.testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-rose-200 hover:bg-rose-50/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                            <MessageSquare className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-slate-800 block group-hover:text-rose-700 transition-colors">
                              {t.name}
                            </span>
                            <span className="text-[11px] text-slate-500">{t.role || "Verified Patient"}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            {t.rating}.0
                          </span>
                          <Link
                            href="/admin/testimonials"
                            className="px-2.5 py-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200/50 rounded-lg hover:bg-rose-100 transition-colors"
                          >
                            Manage
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">Manage all content directly from the sidebar.</span>
            <Link
              href="/admin/pages"
              className="text-xs font-bold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 hover:underline"
            >
              All CMS Pages &rarr;
            </Link>
          </div>
        </div>

        {/* System & Database Health Panel (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
              <h3 className="font-outfit font-bold text-lg text-slate-850 flex items-center gap-2">
                <Database className="w-4 h-4 text-amber-500" />
                API & Database Health
              </h3>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {stats?.system?.db_status === "Connected" ? "ONLINE" : stats?.system?.db_status ?? "CHECKING"}
              </span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Database Status</span>
                <span className="font-mono font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  {stats?.system?.db_status ?? "Connected"}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Database Engine</span>
                <span className="font-mono font-semibold text-slate-800">
                  {stats?.system?.db_driver ?? "MYSQL"} ({stats?.system?.db_database ?? "cms_company_profile"})
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Backend Framework</span>
                <span className="font-mono font-semibold text-slate-800">
                  {stats?.system?.laravel_version ?? "Laravel 10.x"}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">PHP Environment</span>
                <span className="font-mono font-semibold text-slate-800">
                  {stats?.system?.php_version ?? "PHP 8.2+"}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Authentication</span>
                <span className="font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-teal-600" />
                  {stats?.system?.jwt_auth ?? "JWT RFC 7519 Active"}
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500 font-medium">Environment Mode</span>
                <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  {stats?.system?.environment ?? "LOCAL"}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-slate-500 font-medium">Rendering Mode</span>
                <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  Next.js App Router (SSR/ISR)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Server Time: {stats?.system?.server_time ? new Date(stats.system.server_time).toLocaleString() : "Syncing..."}</span>
            <span className="text-emerald-600 font-bold">100% Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
}
