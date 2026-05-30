"use client";

import { useEffect, useState } from "react";
import { Service, fetchAdminServices, createAdminService, updateAdminService, deleteAdminService } from "@/lib/api";
import { AlertCircle, Beaker, CheckCircle2, Edit3, Heart, Layers, Plus, Shield, Sparkles, Stethoscope, Trash2 } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Heart: Heart,
  Beaker: Beaker,
  Shield: Shield,
  Stethoscope: Stethoscope,
  Layers: Layers
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formIcon, setFormIcon] = useState("Stethoscope");
  const [formIsWide, setFormIsWide] = useState(false);
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formEquipments, setFormEquipments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminServices();
      setServices(data);
    } catch (err) {
      setErrorMsg("Failed to retrieve services catalog from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormName(service.name);
    setFormSlug(service.slug);
    setFormDescription(service.description || "");
    setFormIcon(service.icon || "Stethoscope");
    setFormIsWide(service.is_wide === 1 || service.is_wide === true);
    setFormImageUrl(service.image_url || "");
    setFormEquipments(service.equipments || "");
    setErrorMsg("");
  };

  const handleCancel = () => {
    setEditingId(null);
    clearForm();
  };

  const clearForm = () => {
    setFormName("");
    setFormSlug("");
    setFormDescription("");
    setFormIcon("Stethoscope");
    setFormIsWide(false);
    setFormImageUrl("");
    setFormEquipments("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formSlug) {
      setErrorMsg("Name and Slug are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload = {
      name: formName,
      slug: formSlug,
      description: formDescription,
      icon: formIcon,
      is_wide: formIsWide ? 1 : 0,
      image_url: formImageUrl,
      equipments: formEquipments
    };

    try {
      if (editingId) {
        const updated = await updateAdminService(editingId, payload);
        setSuccessMsg("Medical service updated successfully!");
        setServices(services.map(s => s.id === editingId ? updated : s));
        setEditingId(null);
      } else {
        const created = await createAdminService(payload);
        setSuccessMsg("New clinical service registered successfully!");
        setServices([created, ...services]);
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save. Duplicate slug or server connection issue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to retire this clinical service?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminService(id);
      setSuccessMsg("Service retired successfully.");
      setServices(services.filter(s => s.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete service.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage Clinical Services
        </h1>
        <p className="text-slate-500 text-sm">
          Define clinical departments, descriptions, visual branding icons, and homepage grid parameters.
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
        
        {/* Left column: Services Editor Form (4 cols) */}
        <div className="lg:col-span-4 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Department" : "Register Department"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Service Name</label>
              <input
                type="text"
                value={formName}
                onChange={e => {
                  setFormName(e.target.value);
                  if (!editingId) {
                    setFormSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
                  }
                }}
                placeholder="e.g., Cardiology Care"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Slug (Unique URL identifier)</label>
              <input
                type="text"
                value={formSlug}
                onChange={e => setFormSlug(e.target.value)}
                placeholder="e.g., cardiology"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Description Summary</label>
              <textarea
                value={formDescription}
                onChange={e => setFormDescription(e.target.value)}
                placeholder="Provide standard scope of clinical work..."
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Department Image URL */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Department Image URL</label>
              <input
                type="text"
                value={formImageUrl}
                onChange={e => setFormImageUrl(e.target.value)}
                placeholder="e.g. https://images.unsplash.com/photo-..."
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 outline-none text-xs"
              />
            </div>

            {/* Diagnostic Equipments */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Diagnostic Equipments (comma-separated)</label>
              <textarea
                value={formEquipments}
                onChange={e => setFormEquipments(e.target.value)}
                placeholder="e.g. 12-lead ECG, Cardiac Monitor, Defibrillator"
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Icon Picker */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Brand Icon</label>
              <select
                value={formIcon}
                onChange={e => setFormIcon(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              >
                <option value="Heart">Heart (Cardiology)</option>
                <option value="Beaker">Beaker (Laboratory)</option>
                <option value="Shield">Shield (Radiology)</option>
                <option value="Stethoscope">Stethoscope (Pediatrics)</option>
                <option value="Layers">Layers (General Practice)</option>
              </select>
            </div>

            {/* Grid Visibility Parameter */}
            <div className="py-2">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formIsWide}
                  onChange={e => setFormIsWide(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/30 accent-teal-700 cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-700">
                  Wide Homepage Card (2 Columns)
                </span>
              </label>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {editingId ? "Save Changes" : "Create Service"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right column: Current registered services list (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 flex justify-center items-center gap-2">
              <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing Services...</span>
            </div>
          ) : services.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              No services registered in HealthLine profile. Create one to begin.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <th className="p-4 pl-6">Clinical Care Details</th>
                    <th className="p-4">Brand Icon</th>
                    <th className="p-4">Grid Layout</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {services.map(service => {
                    const Icon = ICON_MAP[service.icon || ""] || Stethoscope;
                    const isWide = service.is_wide === 1 || service.is_wide === true;
                    return (
                      <tr key={service.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="p-4 pl-6 max-w-sm">
                          <span className="block font-outfit text-sm font-extrabold text-slate-800">
                            {service.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono block mb-1">/{service.slug}</span>
                          <p className="text-slate-500 font-normal leading-normal text-[11px]">
                            {service.description}
                          </p>
                        </td>
                        <td className="p-4">
                          <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100/50 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-teal-700" />
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                            isWide ? "bg-amber-50 text-amber-700 border border-amber-100" : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}>
                            {isWide ? "Wide Panel (2 Cols)" : "Standard Card"}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleEdit(service)}
                              className="p-2 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(service.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
