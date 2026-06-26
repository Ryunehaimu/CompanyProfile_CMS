"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, LayoutDashboard, Layers, LogOut, Settings, ShoppingBag, User, Megaphone, MessageSquare, HelpCircle } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // Check authentication on client-side mount
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    const isLoginPath = pathname === "/admin/login";

    if (!token) {
      setIsAuthenticated(false);
      if (!isLoginPath) {
        router.push("/admin/login");
      }
    } else {
      setIsAuthenticated(true);
      if (isLoginPath) {
        router.push("/admin");
      }
    }
  }, [pathname, router]);

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    router.push("/admin/login");
  };

  // If we are checking authentication state and are not on login page, render a sleek loading state
  const isLoginPath = pathname === "/admin/login";
  if (isAuthenticated === null && !isLoginPath) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <span className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin" />
        <span className="text-xs font-semibold text-gray-500 tracking-wider uppercase font-mono">Authenticating Portal...</span>
      </div>
    );
  }

  // If rendering the Login screen, bypass the admin sidebar template and render full screen
  if (isLoginPath) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[85vh] gap-8 py-4">
      {/* Admin Sidebar Navigation */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        {/* Sidebar white card panel */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block mb-1">
              DASHBOARD
            </span>
            <h2 className="font-outfit font-extrabold text-2xl text-slate-800">
              HealthLine Admin
            </h2>
          </div>

          <nav className="flex flex-col gap-1 text-sm font-semibold">
            {/* Pages Link */}
            <Link
              href="/admin/pages"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/pages")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              Pages
            </Link>

            {/* Products Link */}
            <Link
              href="/admin/products"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/products")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              Products
            </Link>

            {/* Services Link */}
            <Link
              href="/admin/services"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/services")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              Services
            </Link>

            {/* Doctors Link */}
            <Link
              href="/admin/doctors"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/doctors")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              Doctors
            </Link>

            {/* Banners Link */}
            <Link
              href="/admin/banners"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/banners")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Megaphone className="w-4 h-4 shrink-0" />
              Promo Banners
            </Link>

            {/* Testimonials Link */}
            <Link
              href="/admin/testimonials"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/testimonials")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              Testimonials
            </Link>

            {/* FAQs Link */}
            <Link
              href="/admin/faqs"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/faqs")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              FAQs
            </Link>

            {/* Navigations Link */}
            <Link
              href="/admin/navigations"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname.startsWith("/admin/navigations")
                  ? "text-teal-700 bg-teal-50"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              Nav Menus
            </Link>
          </nav>

          <span className="h-[1px] bg-slate-100" />

          {/* Quick Stats or status */}
          <div className="text-[11px] text-slate-500 space-y-2 font-semibold">
            <div className="flex justify-between">
              <span>Sanctum Auth</span>
              <span className="text-emerald-600 uppercase font-bold">Active</span>
            </div>
            <div className="flex justify-between">
              <span>Laravel API</span>
              <span className="text-teal-600 font-bold">ONLINE</span>
            </div>
          </div>

          <span className="h-[1px] bg-slate-100" />

          {/* Sign Out Trigger Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-600 hover:text-red-500 hover:bg-red-50 border border-transparent transition-all text-left"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Sign Out
          </button>
        </div>

        {/* Back Link */}
        <Link
          href="/products"
          className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 hover:border-slate-300 transition-all text-center shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Return to Public Site
        </Link>
      </aside>

      {/* Main Admin Workspace Panel */}
      <section className="flex-1 min-w-0 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm relative">
        {children}
      </section>
    </div>
  );
}
