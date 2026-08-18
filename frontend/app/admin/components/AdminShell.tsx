"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  LayoutDashboard,
  Layers,
  LogOut,
  Settings,
  ShoppingBag,
  User,
  Megaphone,
  MessageSquare,
  HelpCircle,
  Clock,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  ShieldAlert,
  Newspaper,
  MapPin,
  Sliders,
} from "lucide-react";
import { adminLogout, adminExtendSession, fetchPublicSettings } from "@/lib/api";

const SESSION_TIMEOUT_MS = 10 * 60 * 1000; // 10 minutes
const COUNTDOWN_SECONDS = 60; // 60 seconds grace period before auto-redirect

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>("/Logo-Persegi.jpeg");

  // Session Timeout State
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [isExtending, setIsExtending] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lastActivityRef = useRef<number>(Date.now());
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isLoginPath = pathname === "/admin/login";

  // Check authentication on client-side mount & load dynamic logo
  useEffect(() => {
    fetchPublicSettings().then(st => {
      if (st && (st["site_logo_square"] || st["site_logo"])) {
        setLogoUrl(st["site_logo_square"] || st["site_logo"]);
      }
    }).catch(() => {});

    const token = localStorage.getItem("admin_token");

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
      // Initialize activity time if not set
      const storedActivity = localStorage.getItem("admin_last_activity");
      if (!storedActivity) {
        localStorage.setItem("admin_last_activity", Date.now().toString());
        lastActivityRef.current = Date.now();
      } else {
        lastActivityRef.current = parseInt(storedActivity, 10) || Date.now();
      }
    }
  }, [pathname, router, isLoginPath]);

  // Handle Complete Logout (Backend token destruction + LocalStorage wipe)
  const handleLogout = useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await adminLogout();
    } finally {
      setShowSessionModal(false);
      setIsLoggingOut(false);
      setIsAuthenticated(false);
      router.push("/admin/login");
    }
  }, [router]);

  // Handle Session Extension (Stay on page + refresh token in Laravel)
  const handleExtendSession = async () => {
    setIsExtending(true);
    try {
      await adminExtendSession();
      lastActivityRef.current = Date.now();
      localStorage.setItem("admin_last_activity", Date.now().toString());
      setShowSessionModal(false);
      setCountdown(COUNTDOWN_SECONDS);
      
      // Show success toast
      setToastMessage("Sesi admin berhasil diperpanjang untuk 10 menit ke depan.");
      setTimeout(() => setToastMessage(null), 4000);
    } catch (err) {
      console.error("Failed to extend session:", err);
      // If token expired beyond redemption, force logout
      handleLogout();
    } finally {
      setIsExtending(false);
    }
  };

  // User Activity Listener (throttled)
  useEffect(() => {
    if (!isAuthenticated || isLoginPath || showSessionModal) return;

    let throttleTimeout: NodeJS.Timeout | null = null;

    const handleUserActivity = () => {
      if (throttleTimeout) return;
      
      throttleTimeout = setTimeout(() => {
        const now = Date.now();
        lastActivityRef.current = now;
        localStorage.setItem("admin_last_activity", now.toString());
        throttleTimeout = null;
      }, 10000); // throttle every 10 seconds
    };

    const activityEvents = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "click"];
    activityEvents.forEach((ev) => window.addEventListener(ev, handleUserActivity));

    return () => {
      if (throttleTimeout) clearTimeout(throttleTimeout);
      activityEvents.forEach((ev) => window.removeEventListener(ev, handleUserActivity));
    };
  }, [isAuthenticated, isLoginPath, showSessionModal]);

  // Periodic Inactivity Checker (every 3 seconds)
  useEffect(() => {
    if (!isAuthenticated || isLoginPath) return;

    const checkInactivity = setInterval(() => {
      if (showSessionModal) return;

      const storedActivity = localStorage.getItem("admin_last_activity");
      const lastActivity = storedActivity ? parseInt(storedActivity, 10) : lastActivityRef.current;
      const elapsed = Date.now() - lastActivity;

      if (elapsed >= SESSION_TIMEOUT_MS) {
        setShowSessionModal(true);
        setCountdown(COUNTDOWN_SECONDS);
      }
    }, 3000);

    return () => clearInterval(checkInactivity);
  }, [isAuthenticated, isLoginPath, showSessionModal]);

  // Modal Countdown Timer (Auto-logout if no response in 60s)
  useEffect(() => {
    if (!showSessionModal) {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
      return;
    }

    countdownTimerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [showSessionModal, handleLogout]);

  // Loading state during auth validation
  if (isAuthenticated === null && !isLoginPath) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <span className="w-10 h-10 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
        <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase font-mono">
          Authenticating Portal...
        </span>
      </div>
    );
  }

  // Bypass shell template on login page
  if (isLoginPath) {
    return <>{children}</>;
  }

  const navItems = [
    { label: "Overview", href: "/admin", exact: true, icon: LayoutDashboard },
    { label: "Pages", href: "/admin/pages", exact: false, icon: FileText },
    { label: "Services", href: "/admin/services", exact: false, icon: Layers },
    { label: "Doctors", href: "/admin/doctors", exact: false, icon: User },
    { label: "Products", href: "/admin/products", exact: false, icon: ShoppingBag },
    { label: "Articles", href: "/admin/articles", exact: false, icon: Newspaper },
    { label: "Branch Hubs", href: "/admin/branches", exact: false, icon: MapPin },
    { label: "Promo Banners", href: "/admin/banners", exact: false, icon: Megaphone },
    { label: "Testimonials", href: "/admin/testimonials", exact: false, icon: MessageSquare },
    { label: "FAQs", href: "/admin/faqs", exact: false, icon: HelpCircle },
    { label: "Nav Menus", href: "/admin/navigations", exact: false, icon: Settings },
    { label: "Site Settings", href: "/admin/settings", exact: false, icon: Sliders },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[85vh] gap-8 py-4 relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 p-4 rounded-2xl bg-emerald-900 text-white shadow-xl border border-emerald-700/60 flex items-center gap-3 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 10-Minute Session Timeout Modal */}
      {showSessionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            
            {/* Top Accent Warning Bar */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600" />

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-600 shadow-inner">
                <Clock className="w-7 h-7 animate-pulse" />
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-amber-600 uppercase block mb-1">
                  Security Timeout Alert
                </span>
                <h3 className="font-outfit font-extrabold text-2xl text-slate-850">
                  Sesi Admin Telah Berakhir
                </h3>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed font-semibold max-w-xs">
                Sesi login admin Anda telah tidak aktif atau mencapai batas waktu <strong>10 menit</strong> demi menjaga keamanan sistem CMS.
              </p>
            </div>

            {/* Countdown Badge */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                Otomatis logout dalam:
              </span>
              <span className="font-mono font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                {countdown} Detik
              </span>
            </div>

            {/* Action Buttons: Login Ulang OR Stay (Perpanjang Sesi) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleLogout}
                disabled={isLoggingOut || isExtending}
                className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 border border-slate-200 hover:border-slate-300 disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5 text-slate-500" />
                <span>{isLoggingOut ? "Logging out..." : "Login Ulang"}</span>
              </button>

              <button
                onClick={handleExtendSession}
                disabled={isExtending || isLoggingOut}
                className="w-full py-3 rounded-xl bg-teal-650 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-sm hover:shadow hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <RotateCcw className={`w-3.5 h-3.5 ${isExtending ? "animate-spin" : ""}`} />
                <span>{isExtending ? "Memperpanjang..." : "Perpanjang Sesi"}</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Admin Sidebar Navigation */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <img
              src={logoUrl || "/Logo-Persegi.jpeg"}
              alt="Amelia Medica Clinic"
              className="w-10 h-10 object-contain rounded-xl shadow-xs border border-slate-100 bg-white"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/Logo-Persegi.jpeg";
              }}
            />
            <div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block leading-tight">
                DASHBOARD
              </span>
              <h2 className="font-outfit font-extrabold text-xl text-slate-850 leading-tight">
                Amelia Admin
              </h2>
            </div>
          </div>

          <nav className="flex flex-col gap-1 text-sm font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "text-teal-700 bg-teal-50"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <span className="h-[1px] bg-slate-100" />

          {/* Quick Stats or status */}
          <div className="text-[11px] text-slate-500 space-y-2 font-semibold">
            <div className="flex justify-between items-center">
              <span>Sanctum Session</span>
              <span className="text-emerald-600 uppercase font-bold text-[10px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                10m Timeout
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Laravel API</span>
              <span className="text-teal-600 font-bold">ONLINE</span>
            </div>
          </div>

          <span className="h-[1px] bg-slate-100" />

          {/* Sign Out Trigger Button */}
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-600 hover:text-red-500 hover:bg-red-50 border border-transparent transition-all text-left disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{isLoggingOut ? "Signing Out..." : "Sign Out"}</span>
          </button>
        </div>

        {/* Back Link */}
        <Link
          href="/"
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
