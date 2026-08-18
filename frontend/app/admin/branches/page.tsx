"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Branch,
  fetchAdminBranches,
  createAdminBranch,
  updateAdminBranch,
  deleteAdminBranch,
} from "@/lib/api";
import { AlertCircle, CheckCircle2, Edit3, MapPin, Plus, Trash2, Users, Phone, Clock, Compass } from "lucide-react";

export default function AdminBranchesPage() {
  const router = useRouter();
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formCityId, setFormCityId] = useState("");
  const [formIsland, setFormIsland] = useState("Jawa");
  const [formAddress, setFormAddress] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formHours, setFormHours] = useState("Layanan Keperawatan 24/7");
  const [formActiveStaff, setFormActiveStaff] = useState(25);
  const [formCoordX, setFormCoordX] = useState(50);
  const [formCoordY, setFormCoordY] = useState(50);
  const [formOrder, setFormOrder] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminBranches();
      setBranches(data);
    } catch (err) {
      setErrorMsg("Gagal memuat data cabang wilayah dari API.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (branch: Branch) => {
    setEditingId(branch.id);
    setFormName(branch.name);
    setFormCityId(branch.city_id);
    setFormIsland(branch.island);
    setFormAddress(branch.address);
    setFormPhone(branch.phone);
    setFormHours(branch.hours);
    setFormActiveStaff(branch.active_staff);
    setFormCoordX(branch.coord_x);
    setFormCoordY(branch.coord_y);
    setFormOrder(branch.order || 1);
    setErrorMsg("");
  };

  const clearForm = () => {
    setEditingId(null);
    setFormName("");
    setFormCityId("");
    setFormIsland("Jawa");
    setFormAddress("");
    setFormPhone("");
    setFormHours("Layanan Keperawatan 24/7");
    setFormActiveStaff(25);
    setFormCoordX(50);
    setFormCoordY(50);
    setFormOrder(branches.length + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formAddress.trim() || !formPhone.trim()) {
      setErrorMsg("Nama Hub, Alamat, dan Telepon wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload: Partial<Branch> = {
      name: formName,
      city_id: formCityId || undefined,
      island: formIsland,
      address: formAddress,
      phone: formPhone,
      hours: formHours,
      active_staff: Number(formActiveStaff),
      coord_x: Number(formCoordX),
      coord_y: Number(formCoordY),
      order: Number(formOrder),
    };

    try {
      if (editingId) {
        const updated = await updateAdminBranch(editingId, payload);
        setSuccessMsg("Cabang hub operasional berhasil diperbarui!");
        setBranches(branches.map(b => b.id === editingId ? updated : b));
        clearForm();
      } else {
        const created = await createAdminBranch(payload);
        setSuccessMsg("Cabang hub baru berhasil ditambahkan!");
        setBranches([...branches, created]);
        clearForm();
      }
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menyimpan cabang. Pastikan ID unik dan server aktif.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus cabang hub ini?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminBranch(id);
      setSuccessMsg("Cabang berhasil dihapus.");
      setBranches(branches.filter(b => b.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menghapus cabang.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Kelola Hub Kantor &amp; Wilayah Layanan
        </h1>
        <p className="text-slate-500 text-sm">
          Atur lokasi cabang operasional, nomor hotline per kota, jumlah perawat siaga, dan titik koordinat peta interaktif.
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
        {/* Form Column (5 cols) */}
        <div className="lg:col-span-5 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-outfit font-extrabold text-lg text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Cabang Hub" : "Tambah Cabang Hub Baru"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Hub Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Nama Hub / Kantor</label>
              <input
                type="text"
                value={formName}
                onChange={e => setFormName(e.target.value)}
                placeholder="e.g. HQ Jakarta Selatan, Hub Bandung"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* City ID & Island */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">ID Kota (Slug)</label>
                <input
                  type="text"
                  value={formCityId}
                  onChange={e => setFormCityId(e.target.value)}
                  placeholder="e.g. jakarta, bandung"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Wilayah / Pulau</label>
                <select
                  value={formIsland}
                  onChange={e => setFormIsland(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                >
                  <option value="Jawa">Jawa</option>
                  <option value="Sumatera">Sumatera</option>
                  <option value="Bali & Nusa Tenggara">Bali &amp; Nusa Tenggara</option>
                  <option value="Sulawesi">Sulawesi</option>
                  <option value="Kalimantan">Kalimantan</option>
                  <option value="Papua">Papua</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Alamat Lengkap</label>
              <textarea
                value={formAddress}
                onChange={e => setFormAddress(e.target.value)}
                placeholder="Jl. Jenderal Sudirman Kav. 21-22, Jakarta..."
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Phone & Hours */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Nomor Telepon</label>
                <input
                  type="text"
                  value={formPhone}
                  onChange={e => setFormPhone(e.target.value)}
                  placeholder="e.g. +62 (21) 555-8899"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Jam Operasional</label>
                <input
                  type="text"
                  value={formHours}
                  onChange={e => setFormHours(e.target.value)}
                  placeholder="e.g. Layanan 24/7"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>

            {/* Staff & Coordinates on SVG Map */}
            <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Perawat Aktif</label>
                <input
                  type="number"
                  value={formActiveStaff}
                  onChange={e => setFormActiveStaff(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 focus:border-teal-500 outline-none text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Peta X (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formCoordX}
                  onChange={e => setFormCoordX(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 focus:border-teal-500 outline-none text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Peta Y (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formCoordY}
                  onChange={e => setFormCoordY(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 focus:border-teal-500 outline-none text-xs font-semibold"
                />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 font-medium leading-normal">
              Koordinat X dan Y (0-100%) menentukan letak lingkaran penunjuk pada peta Indonesia di homepage.
            </p>

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-teal-800/60 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {editingId ? "Simpan Perubahan" : "Tambah Hub"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={clearForm}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all shadow-sm"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            {loading ? (
              <div className="p-12 flex justify-center items-center gap-2">
                <span className="w-6 h-6 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin" />
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Memuat Cabang Hub...</span>
              </div>
            ) : branches.length === 0 ? (
              <div className="p-12 text-center text-slate-450 text-sm">
                Belum ada cabang hub operasional yang tersimpan.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {branches.map(branch => (
                  <div key={branch.id} className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[9px] font-bold border border-teal-100 uppercase">
                          {branch.island}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ID: {branch.city_id} (X: {branch.coord_x}%, Y: {branch.coord_y}%)
                        </span>
                      </div>

                      <h4 className="font-outfit font-extrabold text-slate-800 text-base leading-snug">
                        {branch.name}
                      </h4>

                      <p className="text-xs text-slate-500 leading-relaxed font-normal">
                        {branch.address}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-slate-600 pt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-teal-600" />
                          {branch.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          {branch.hours}
                        </span>
                        <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                          <Users className="w-3 h-3" />
                          {branch.active_staff} Perawat
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => handleEdit(branch)}
                        className="p-2 text-slate-550 hover:text-teal-750 hover:bg-teal-50 rounded-lg transition-colors border border-slate-150"
                        title="Edit Cabang"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(branch.id)}
                        className="p-2 text-slate-400 hover:text-red-650 hover:bg-red-50 rounded-lg transition-colors border border-slate-150"
                        title="Hapus Cabang"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
