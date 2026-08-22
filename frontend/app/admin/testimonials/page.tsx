"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Testimonial, Service, fetchAdminTestimonials, createAdminTestimonial, updateAdminTestimonial, deleteAdminTestimonial, fetchAdminServices } from "@/lib/api";
import { AlertCircle, CheckCircle2, Edit3, MessageSquare, Plus, Trash2, Star, Layers } from "lucide-react";

export default function AdminTestimonialsPage() {
  const router = useRouter();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formContent, setFormContent] = useState("");
  const [formBadge, setFormBadge] = useState("");
  const [formServiceId, setFormServiceId] = useState<number | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadTestimonials();
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await fetchAdminServices();
      setServices(data);
    } catch (err) {
      console.error("Failed to load services for testimonial dropdown.", err);
    }
  };

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminTestimonials();
      setTestimonials(data);
    } catch (err) {
      setErrorMsg("Failed to retrieve testimonials from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setFormName(testimonial.name);
    setFormRole(testimonial.role || "");
    setFormRating(testimonial.rating);
    setFormContent(testimonial.content);
    setFormBadge(testimonial.badge || "");
    setFormServiceId(testimonial.service_id || "");
    setErrorMsg("");
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      clearForm();
      setErrorMsg("");
    } else {
      const isFormEmpty = !formName && !formRole && !formContent && !formBadge && !formServiceId;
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
    setFormName("");
    setFormRole("");
    setFormRating(5);
    setFormContent("");
    setFormBadge("");
    setFormServiceId("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formContent) {
      setErrorMsg("Name and Content review message are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload: Partial<Testimonial> = {
      name: formName,
      role: formRole || undefined,
      rating: formRating,
      content: formContent,
      badge: formBadge || undefined,
      service_id: formServiceId ? Number(formServiceId) : null,
    };

    try {
      if (editingId) {
        const updated = await updateAdminTestimonial(editingId, payload);
        setBannersList(testimonials.map(t => t.id === editingId ? updated : t));
        setSuccessMsg("Testimonial updated successfully!");
        setEditingId(null);
      } else {
        const created = await createAdminTestimonial(payload);
        setBannersList([created, ...testimonials]);
        setSuccessMsg("New testimonial created successfully!");
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save testimonial. Verify server connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const setBannersList = (updatedList: Testimonial[]) => {
    setTestimonials(updatedList);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminTestimonial(id);
      setSuccessMsg("Testimonial deleted successfully.");
      setTestimonials(testimonials.filter(t => t.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete testimonial.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage Testimonials
        </h1>
        <p className="text-slate-500 text-sm">
          Update patient reviews, ratings, designations, and highlight badges displayed on the homepage slider.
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
        {/* Form Column (4 cols) */}
        <div className="lg:col-span-4 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Testimonial" : "Register Testimonial"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Patient/User Name</label>
              <input
                type="text"
                value={formName}
                onChange={e => setFormName(e.target.value)}
                placeholder="e.g. Budi Santoso"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Role */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Designation/Role</label>
              <input
                type="text"
                value={formRole}
                onChange={e => setFormRole(e.target.value)}
                placeholder="e.g. Pasien Rawat Jalan / Karyawan Swasta"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Rating & Badge */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Stars Rating</label>
                <select
                  value={formRating}
                  onChange={e => setFormRating(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Badge/Tag</label>
                <input
                  type="text"
                  value={formBadge}
                  onChange={e => setFormBadge(e.target.value)}
                  placeholder="e.g. Terverifikasi"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Assigned Service (Layanan Terkait)</label>
              <select
                value={formServiceId}
                onChange={e => setFormServiceId(e.target.value ? Number(e.target.value) : "")}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 dark:text-slate-100 font-semibold outline-none text-xs bg-white dark:bg-slate-900"
              >
                <option value="">-- General / Homepage Testimonial --</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Content */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Review Description</label>
              <textarea
                value={formContent}
                onChange={e => setFormContent(e.target.value)}
                placeholder="Write the patient's testimony details..."
                rows={4}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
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
                {editingId ? "Save Changes" : "Create Review"}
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

        {/* List Column (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 flex justify-center items-center gap-2">
              <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing Reviews...</span>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="p-12 text-center text-slate-450 text-sm">
              No testimonial reviews registered. Register patient reviews to display on the slider.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <th className="p-4 pl-6">Review Content</th>
                    <th className="p-4">Author/Role</th>
                    <th className="p-4">Stars</th>
                    <th className="p-4">Badge</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {testimonials.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="p-4 pl-6 max-w-sm">
                        <p className="text-slate-650 font-normal leading-normal text-[11px] line-clamp-3">
                          "{item.content}"
                        </p>
                      </td>
                      <td className="p-4">
                        <span className="block font-outfit text-sm font-extrabold text-slate-800">
                          {item.name}
                        </span>
                        {item.role && (
                          <span className="text-[10px] text-slate-400 font-semibold block">{item.role}</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < item.rating
                                  ? "text-amber-500 fill-amber-500"
                                  : "text-slate-200 fill-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1.5 items-start">
                          {item.badge ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-teal-100/80 dark:bg-teal-950/80 border border-teal-300/80 dark:border-teal-700/80 text-teal-800 dark:text-teal-200 text-[10px] font-bold tracking-wide shadow-xs">
                              {item.badge}
                            </span>
                          ) : null}
                          {item.service_id ? (
                            (() => {
                              const svc = services.find(s => String(s.id) === String(item.service_id));
                              const svcName = item.service?.name || svc?.name || `Layanan #${item.service_id}`;
                              return (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-100/90 dark:bg-purple-950/90 border border-purple-300 dark:border-purple-700/80 text-purple-850 dark:text-purple-200 text-[10px] font-extrabold tracking-wide shadow-xs">
                                  <Layers className="w-2.5 h-2.5 shrink-0 opacity-80" />
                                  <span>{svcName}</span>
                                </span>
                              );
                            })()
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-medium text-[10px]">
                              General
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-2 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors border border-slate-100"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-100"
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
