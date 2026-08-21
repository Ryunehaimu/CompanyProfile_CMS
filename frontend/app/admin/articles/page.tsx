"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Article,
  fetchAdminArticles,
  createAdminArticle,
  updateAdminArticle,
  deleteAdminArticle,
} from "@/lib/api";
import { AlertCircle, CheckCircle2, Edit3, Newspaper, Plus, Trash2, Sparkles, BookOpen, Clock, Tag } from "lucide-react";
import ImageInputWithUpload from "@/app/admin/components/ImageInputWithUpload";

export default function AdminArticlesPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formCategory, setFormCategory] = useState("Tips Kesehatan");
  const [formReadTime, setFormReadTime] = useState("3 Min Baca");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formIsPublished, setFormIsPublished] = useState(true);
  const [formPublishedDate, setFormPublishedDate] = useState(new Date().toISOString().split("T")[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminArticles();
      setArticles(data);
    } catch (err) {
      setErrorMsg("Gagal memuat daftar artikel kesehatan dari API.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (article: Article) => {
    setEditingId(article.id);
    setFormTitle(article.title);
    setFormSlug(article.slug);
    setFormCategory(article.category || "Tips Kesehatan");
    setFormReadTime(article.read_time || "3 Min Baca");
    setFormExcerpt(article.excerpt || "");
    setFormContent(article.content || "");
    setFormImageUrl(article.image_url || "");
    setFormIsPublished(article.is_published ?? true);
    setFormPublishedDate(article.published_date || new Date().toISOString().split("T")[0]);
    setErrorMsg("");
  };

  const clearForm = () => {
    setEditingId(null);
    setFormTitle("");
    setFormSlug("");
    setFormCategory("Tips Kesehatan");
    setFormReadTime("3 Min Baca");
    setFormExcerpt("");
    setFormContent("");
    setFormImageUrl("");
    setFormIsPublished(true);
    setFormPublishedDate(new Date().toISOString().split("T")[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setErrorMsg("Judul artikel wajib diisi.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload: Partial<Article> = {
      title: formTitle,
      slug: formSlug || undefined,
      category: formCategory,
      read_time: formReadTime,
      excerpt: formExcerpt,
      content: formContent,
      image_url: formImageUrl,
      is_published: formIsPublished,
      published_date: formPublishedDate,
    };

    try {
      if (editingId) {
        const updated = await updateAdminArticle(editingId, payload);
        setSuccessMsg("Artikel kesehatan berhasil diperbarui!");
        setArticles(articles.map(a => a.id === editingId ? updated : a));
        clearForm();
      } else {
        const created = await createAdminArticle(payload);
        setSuccessMsg("Artikel kesehatan baru berhasil dipublikasikan!");
        setArticles([created, ...articles]);
        clearForm();
      }
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Gagal menyimpan artikel. Pastikan slug unik dan server aktif.";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus artikel ini?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminArticle(id);
      setSuccessMsg("Artikel berhasil dihapus.");
      setArticles(articles.filter(a => a.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Gagal menghapus artikel.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Kelola Artikel Kesehatan
        </h1>
        <p className="text-slate-500 text-sm">
          Tulis, edit, dan publikasikan panduan serta artikel edukasi medis untuk halaman depan portal.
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
            <Newspaper className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit Artikel" : "Tulis Artikel Baru"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Judul Artikel</label>
              <input
                type="text"
                value={formTitle}
                onChange={e => setFormTitle(e.target.value)}
                placeholder="e.g. Panduan Merawat Orang Tua dengan NGT di Rumah"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Slug & Category */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Kategori</label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={e => setFormCategory(e.target.value)}
                  placeholder="e.g. Layanan NGT, Tips Medis"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Estimasi Baca</label>
                <input
                  type="text"
                  value={formReadTime}
                  onChange={e => setFormReadTime(e.target.value)}
                  placeholder="e.g. 4 Min Baca"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>
            </div>

            {/* Excerpt */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Ringkasan Singkat (Excerpt)</label>
              <textarea
                value={formExcerpt}
                onChange={e => setFormExcerpt(e.target.value)}
                placeholder="Ringkasan 1-2 kalimat untuk kartu artikel..."
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            {/* Content */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Konten Lengkap</label>
              <textarea
                value={formContent}
                onChange={e => setFormContent(e.target.value)}
                placeholder="Tuliskan isi artikel edukasi kesehatan lengkap..."
                rows={5}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed font-sans"
              />
            </div>

            {/* Image URL & Upload */}
            <ImageInputWithUpload
              label="Gambar Utama Artikel"
              value={formImageUrl}
              onChange={(url) => setFormImageUrl(url)}
              folder="articles"
              placeholder="e.g. https://images.unsplash.com/photo-..."
              helpText="Unggah gambar header artikel (maks 10 MB) atau gunakan tautan gambar."
            />

            {/* Date & Published toggle */}
            <div className="grid grid-cols-2 gap-3 items-center pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Tanggal Terbit</label>
                <input
                  type="date"
                  value={formPublishedDate}
                  onChange={e => setFormPublishedDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
              </div>

              <div className="pt-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formIsPublished}
                    onChange={e => setFormIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/30 accent-teal-700 cursor-pointer"
                  />
                  <span className="text-xs font-bold text-slate-700">Publikasikan</span>
                </label>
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
                {editingId ? "Simpan Perubahan" : "Publikasikan Artikel"}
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
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Memuat Artikel...</span>
              </div>
            ) : articles.length === 0 ? (
              <div className="p-12 text-center text-slate-450 text-sm">
                Belum ada artikel kesehatan yang tersimpan. Tulis artikel pertama Anda.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {articles.map(article => (
                  <div key={article.id} className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                    <div className="flex gap-4">
                      {/* Image Thumbnail */}
                      <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
                        <img
                          src={article.image_url || "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=400"}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="inline-block px-2 py-0.5 rounded bg-teal-50 text-teal-700 text-[9px] font-bold border border-teal-100">
                            {article.category || "Tips Kesehatan"}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold">
                            {article.read_time}
                          </span>
                          {!article.is_published && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[8px] font-bold uppercase">
                              Draft
                            </span>
                          )}
                        </div>

                        <h4 className="font-outfit font-extrabold text-slate-800 text-sm leading-snug">
                          {article.title}
                        </h4>

                        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed font-normal">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => handleEdit(article)}
                        className="p-2 text-slate-550 hover:text-teal-750 hover:bg-teal-50 rounded-lg transition-colors border border-slate-150"
                        title="Edit Artikel"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="p-2 text-slate-400 hover:text-red-650 hover:bg-red-50 rounded-lg transition-colors border border-slate-150"
                        title="Hapus Artikel"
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
