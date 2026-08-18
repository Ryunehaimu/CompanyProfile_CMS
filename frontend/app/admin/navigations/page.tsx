"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navigation, fetchAdminNavigations, createAdminNavigation, updateAdminNavigation, deleteAdminNavigation, fetchPublicPage, updateAdminPage } from "@/lib/api";
import { 
  AlertCircle, 
  CheckCircle2, 
  Edit3, 
  Compass, 
  Plus, 
  Sparkles, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Save,
  HeartPulse,
  Stethoscope,
  Shield,
  Pill,
  Heart,
  PlusSquare,
  Activity
} from "lucide-react";

const AVAILABLE_ICONS = [
  { name: "Activity", icon: Activity, label: "Pulse Wave" },
  { name: "HeartPulse", icon: HeartPulse, label: "Heart Rate" },
  { name: "Stethoscope", icon: Stethoscope, label: "Stethoscope" },
  { name: "Shield", icon: Shield, label: "Medical Shield" },
  { name: "Pill", icon: Pill, label: "Pharmacy Pill" },
  { name: "Heart", icon: Heart, label: "Healthcare Heart" },
  { name: "PlusSquare", icon: PlusSquare, label: "Red Cross Style" },
];

export default function AdminNavigationsPage() {
  const router = useRouter();
  const [navigations, setNavigations] = useState<Navigation[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formLabel, setFormLabel] = useState("");
  const [formUrl, setFormUrl] = useState("");
  const [formOrder, setFormOrder] = useState("0");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Global Branding Settings State
  const [companyName, setCompanyName] = useState("");
  const [logoIcon, setLogoIcon] = useState("Activity");
  const [homePage, setHomePage] = useState<any>(null);
  const [isSavingBranding, setIsSavingBranding] = useState(false);

  useEffect(() => {
    loadNavigations();
    loadBranding();
  }, []);

  const loadNavigations = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminNavigations();
      // Sort client-side by order index
      setNavigations(data.sort((a, b) => a.order - b.order));
    } catch (err) {
      setErrorMsg("Failed to retrieve navigation menus from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const loadBranding = async () => {
    try {
      const pageData = await fetchPublicPage("home");
      setHomePage(pageData);
      setCompanyName(pageData.company_name || "Klinik Amelia Medica");
      setLogoIcon(pageData.logo_icon || "Activity");
    } catch (e) {
      console.error("Failed to load global company branding", e);
    }
  };

  const handleSaveBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName) {
      setErrorMsg("Company name is required.");
      return;
    }
    setIsSavingBranding(true);
    setErrorMsg("");
    setSuccessMsg("");
    try {
      if (homePage?.id) {
        await updateAdminPage(homePage.id, {
          company_name: companyName,
          logo_icon: logoIcon,
          title: homePage.title,
          slug: homePage.slug,
          content: homePage.content
        });
        setSuccessMsg("Company branding & logo updated successfully!");
        setTimeout(() => setSuccessMsg(""), 3500);
      } else {
        setErrorMsg("Home page record not found in the CMS database.");
      }
    } catch (err) {
      setErrorMsg("Failed to update branding settings in Laravel backend.");
    } finally {
      setIsSavingBranding(false);
    }
  };

  const handleEdit = (nav: Navigation) => {
    setEditingId(nav.id);
    setFormLabel(nav.label);
    setFormUrl(nav.url);
    setFormOrder(String(nav.order));
    setErrorMsg("");
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      clearForm();
      setErrorMsg("");
    } else {
      const isFormEmpty = !formLabel && !formUrl;
      if (isFormEmpty) {
        router.back();
      } else {
        if (confirm("Apakah Anda yakin ingin membatalkan dan mengosongkan form?")) {
          clearForm();
          setErrorMsg("");
        }
      }
    }
  };

  const clearForm = () => {
    setFormLabel("");
    setFormUrl("");
    setFormOrder("0");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formLabel || !formUrl) {
      setErrorMsg("Label and Redirect URL are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload = {
      label: formLabel,
      url: formUrl,
      order: parseInt(formOrder) || 0
    };

    try {
      if (editingId) {
        const updated = await updateAdminNavigation(editingId, payload);
        setSuccessMsg("Navigation link updated successfully!");
        const updatedList = navigations.map(n => n.id === editingId ? updated : n);
        setNavigations(updatedList.sort((a, b) => a.order - b.order));
        setEditingId(null);
      } else {
        const created = await createAdminNavigation(payload);
        setSuccessMsg("New dynamic navigation node added!");
        const updatedList = [...navigations, created];
        setNavigations(updatedList.sort((a, b) => a.order - b.order));
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save navigation parameters. Connection issues.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this navigation node? This will immediately alter the public header navbar!")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminNavigation(id);
      setSuccessMsg("Navigation node deleted successfully.");
      setNavigations(navigations.filter(n => n.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete navigation.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage Header Navigations
        </h1>
        <p className="text-slate-500 text-sm">
          Add, configure, and re-order clinical header navigation menu links in real-time. Changes are immediately reflected across the website.
        </p>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-bold flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Navigation Editor + Branding (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Card 1: Dynamic Navigation Link Node Editor */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Compass className="w-4 h-4 text-teal-600" />
              {editingId ? "Edit Navigation Node" : "Add Navigation Node"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
              {/* Label */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Menu Label</label>
                <input
                  type="text"
                  value={formLabel}
                  onChange={e => setFormLabel(e.target.value)}
                  placeholder="e.g., Doctors, Pharmacy"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* Redirect URL */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Redirect URL Route</label>
                <input
                  type="text"
                  value={formUrl}
                  onChange={e => setFormUrl(e.target.value)}
                  placeholder="e.g., /services or /products"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs"
                />
              </div>

              {/* Display Order Index */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Display Order Index</label>
                <input
                  type="number"
                  value={formOrder}
                  onChange={e => setFormOrder(e.target.value)}
                  placeholder="e.g., 1, 2, 3"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {editingId ? "Save Changes" : "Add Menu Link"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all shadow-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Company Branding & Logo Config */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-650 animate-pulse" />
              Company Branding & Logo
            </h3>

            <form onSubmit={handleSaveBranding} className="space-y-4 text-sm font-semibold">
              
              {/* Company Name Field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Company Brand Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  placeholder="e.g., Klinik Amelia Medica"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              {/* Dynamic Icon Select with previews */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Brand Logo Icon</label>
                
                <div className="grid grid-cols-4 gap-2">
                  {AVAILABLE_ICONS.map((item) => {
                    const IconComponent = item.icon;
                    const isSelected = logoIcon === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setLogoIcon(item.name)}
                        title={item.label}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                          isSelected
                            ? "bg-teal-50 border-teal-500 text-teal-700 shadow-sm font-bold scale-[1.02]"
                            : "bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-650 hover:bg-slate-50/50"
                        }`}
                      >
                        <IconComponent className="w-4 h-4 shrink-0" />
                        <span className="text-[8px] font-mono text-center truncate max-w-full leading-none mt-1">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action save button */}
              <button
                type="submit"
                disabled={isSavingBranding}
                className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isSavingBranding ? (
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                Save Branding Settings
              </button>

            </form>
          </div>

        </div>

        {/* Right column: Current active navigations directory (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 flex justify-center items-center gap-2">
              <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing Active Navbars...</span>
            </div>
          ) : navigations.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              No header links registered. Create one to begin populating navbar.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <th className="p-4 pl-6">Header Menu Label</th>
                    <th className="p-4">Redirect Route Path</th>
                    <th className="p-4">Display Order</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {navigations.map(nav => (
                    <tr key={nav.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="p-4 pl-6 font-outfit text-sm font-extrabold text-slate-800">
                        {nav.label}
                      </td>
                      <td className="p-4 text-teal-700 font-mono">
                        {nav.url}
                      </td>
                      <td className="p-4 font-mono text-slate-500">
                        <span className="px-2 py-1 rounded bg-slate-100 border border-slate-200">
                          #{nav.order}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(nav)}
                            className="p-2 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(nav.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
        
      </div>
    </div>
  );
}
