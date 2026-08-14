"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Doctor, fetchAdminDoctors, createAdminDoctor, updateAdminDoctor, deleteAdminDoctor } from "@/lib/api";
import { AlertCircle, CheckCircle2, Edit3, Image as ImageIcon, Plus, Sparkles, Star, Trash2, User } from "lucide-react";

export default function AdminDoctorsPage() {
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSpecialty, setFormSpecialty] = useState("General Practice");
  const [formRating, setFormRating] = useState("5.0");
  const [formReviews, setFormReviews] = useState("0");
  const [formAvailability, setFormAvailability] = useState("");
  const [formAvatar, setFormAvatar] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminDoctors();
      setDoctors(data);
    } catch (err) {
      setErrorMsg("Failed to retrieve specialist list from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingId(doctor.id);
    setFormName(doctor.name);
    setFormSpecialty(doctor.specialty);
    setFormRating(String(doctor.rating ?? "5.0"));
    setFormReviews(String(doctor.reviews ?? "0"));
    setFormAvailability(doctor.availability || "");
    setFormAvatar(doctor.avatar || "");
    setErrorMsg("");
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      clearForm();
      setErrorMsg("");
    } else {
      const isFormEmpty = !formName && !formAvailability && !formAvatar;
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
    setFormSpecialty("General Practice");
    setFormRating("5.0");
    setFormReviews("0");
    setFormAvailability("");
    setFormAvatar("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formSpecialty) {
      setErrorMsg("Name and Specialty are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload = {
      name: formName,
      specialty: formSpecialty,
      rating: parseFloat(formRating) || 5.0,
      reviews: parseInt(formReviews) || 0,
      availability: formAvailability,
      avatar: formAvatar || "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200"
    };

    try {
      if (editingId) {
        const updated = await updateAdminDoctor(editingId, payload);
        setSuccessMsg("Specialist profile updated successfully!");
        setDoctors(doctors.map(d => d.id === editingId ? updated : d));
        setEditingId(null);
      } else {
        const created = await createAdminDoctor(payload);
        setSuccessMsg("New specialist registered successfully!");
        setDoctors([created, ...doctors]);
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save specialist records.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to retire this doctor profile?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminDoctor(id);
      setSuccessMsg("Doctor profile removed successfully.");
      setDoctors(doctors.filter(d => d.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete doctor.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage Specialists
        </h1>
        <p className="text-slate-500 text-sm">
          Define specialized doctors schedules, reviews ratings, clinical specialties, and profile avatars.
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
        
        {/* Left column: Doctor Editor Form (4 cols) */}
        <div className="lg:col-span-4 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Specialist" : "Register Specialist"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Doctor Name</label>
              <input
                type="text"
                value={formName}
                onChange={e => setFormName(e.target.value)}
                placeholder="e.g., Dr. Sarah Jenkins"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Specialty */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Specialty</label>
              <input
                type="text"
                value={formSpecialty}
                onChange={e => setFormSpecialty(e.target.value)}
                placeholder="e.g., Cardiology, Pediatrics"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Rating and Reviews Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Rating (0 - 5)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formRating}
                  onChange={e => setFormRating(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Reviews Count</label>
                <input
                  type="number"
                  min="0"
                  value={formReviews}
                  onChange={e => setFormReviews(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Availability Schedule</label>
              <textarea
                value={formAvailability}
                onChange={e => setFormAvailability(e.target.value)}
                placeholder="e.g., Mon, Wed, Fri&#10;09:00 AM - 04:30 PM"
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Avatar image url */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Avatar Photo URL</label>
              <div className="flex gap-3 items-center">
                <input
                  type="text"
                  value={formAvatar}
                  onChange={e => setFormAvatar(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs"
                />
                <div className="w-10 h-10 rounded-full border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                  {formAvatar ? (
                    <img src={formAvatar} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-4 h-4 text-slate-300" />
                  )}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {editingId ? "Save Changes" : "Register Specialist"}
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

        {/* Right column: Current registered doctors list (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 flex justify-center items-center gap-2">
              <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing Specialists...</span>
            </div>
          ) : doctors.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              No doctors registered in HealthLine profile. Register one to begin.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <th className="p-4 pl-6">Doctor Details</th>
                    <th className="p-4">Specialty</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Availability</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {doctors.map(doctor => (
                    <tr key={doctor.id} className="hover:bg-slate-50/40 transition-colors">
                      {/* Avatar + Name */}
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full border border-slate-200 bg-slate-50 overflow-hidden shrink-0 relative">
                            {doctor.avatar ? (
                              <img
                                src={doctor.avatar}
                                alt={doctor.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <User className="w-4 h-4 text-slate-300" />
                              </div>
                            )}
                          </div>
                          <span className="block font-outfit text-sm font-extrabold text-slate-800">
                            {doctor.name}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-teal-50 text-teal-700 border border-teal-100 uppercase tracking-wider">
                          {doctor.specialty}
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{doctor.rating}</span>
                          <span className="text-[10px] text-slate-400">({doctor.reviews})</span>
                        </div>
                      </td>
                      <td className="p-4 text-[10px] text-slate-500 font-normal leading-normal whitespace-pre-line">
                        {doctor.availability}
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(doctor)}
                            className="p-2 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(doctor.id)}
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
