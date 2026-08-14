"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Faq, fetchAdminFaqs, createAdminFaq, updateAdminFaq, deleteAdminFaq } from "@/lib/api";
import { AlertCircle, CheckCircle2, Edit3, HelpCircle, Plus, Trash2, ArrowUpDown } from "lucide-react";

export default function AdminFaqsPage() {
  const router = useRouter();
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form State
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formQuestion, setFormQuestion] = useState("");
  const [formAnswer, setFormAnswer] = useState("");
  const [formPageSlug, setFormPageSlug] = useState("services");
  const [formOrder, setFormOrder] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminFaqs();
      setFaqs(data);
    } catch (err) {
      setErrorMsg("Failed to retrieve FAQs from Laravel.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (faq: Faq) => {
    setEditingId(faq.id);
    setFormQuestion(faq.question);
    setFormAnswer(faq.answer);
    setFormPageSlug(faq.page_slug || "services");
    setFormOrder(faq.order || 0);
    setErrorMsg("");
  };

  const handleCancel = () => {
    if (editingId) {
      setEditingId(null);
      clearForm();
      setErrorMsg("");
    } else {
      const isFormEmpty = !formQuestion && !formAnswer;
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
    setFormQuestion("");
    setFormAnswer("");
    setFormPageSlug("services");
    setFormOrder(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formQuestion || !formAnswer) {
      setErrorMsg("Question and Answer text are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    const payload: Partial<Faq> = {
      question: formQuestion,
      answer: formAnswer,
      page_slug: formPageSlug,
      order: formOrder,
    };

    try {
      if (editingId) {
        const updated = await updateAdminFaq(editingId, payload);
        setBannersList(faqs.map(f => f.id === editingId ? updated : f));
        setSuccessMsg("FAQ updated successfully!");
        setEditingId(null);
      } else {
        const created = await createAdminFaq(payload);
        setBannersList([...faqs, created]);
        setSuccessMsg("New FAQ registered successfully!");
      }
      clearForm();
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to save FAQ. Verify server connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const setBannersList = (updatedList: Faq[]) => {
    // Sort by order asc
    const sorted = [...updatedList].sort((a, b) => (a.order || 0) - (b.order || 0));
    setFaqs(sorted);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;

    setErrorMsg("");
    setSuccessMsg("");
    try {
      await deleteAdminFaq(id);
      setSuccessMsg("FAQ deleted successfully.");
      setFaqs(faqs.filter(f => f.id !== id));
      setTimeout(() => setSuccessMsg(""), 3500);
    } catch (err) {
      setErrorMsg("Failed to delete FAQ.");
    }
  };

  return (
    <div className="space-y-6 text-slate-700">
      {/* Title */}
      <div>
        <h1 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
          Manage FAQs
        </h1>
        <p className="text-slate-500 text-sm">
          Add, organize, and edit Frequently Asked Questions dynamically loaded on the services page.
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
            <HelpCircle className="w-4 h-4 text-teal-600" />
            {editingId ? "Edit FAQ" : "Register FAQ"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm font-semibold">
            {/* Question */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Question</label>
              <input
                type="text"
                value={formQuestion}
                onChange={e => setFormQuestion(e.target.value)}
                placeholder="e.g. Bagaimana cara melakukan pendaftaran online?"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
              />
            </div>

            {/* Answer */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Answer Details</label>
              <textarea
                value={formAnswer}
                onChange={e => setFormAnswer(e.target.value)}
                placeholder="Provide standard answer details..."
                rows={5}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-normal outline-none text-xs leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Page Slug */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Target Page</label>
                <select
                  value={formPageSlug}
                  onChange={e => setFormPageSlug(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                >
                  <option value="services">Services Page</option>
                  <option value="home">Home Page</option>
                  <option value="products">Products Page</option>
                </select>
              </div>

              {/* Order index */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Display Order</label>
                <input
                  type="number"
                  value={formOrder}
                  onChange={e => setFormOrder(Number(e.target.value))}
                  placeholder="0"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 text-slate-800 font-semibold outline-none text-xs"
                />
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
                {editingId ? "Save Changes" : "Create FAQ"}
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
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Syncing FAQs...</span>
            </div>
          ) : faqs.length === 0 ? (
            <div className="p-12 text-center text-slate-450 text-sm">
              No FAQ items registered. Add some to display on target pages.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase font-mono">
                    <th className="p-4 pl-6">Order</th>
                    <th className="p-4">Question</th>
                    <th className="p-4">Answer</th>
                    <th className="p-4">Target Page</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {faqs.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="p-4 pl-6 text-slate-450 font-mono text-[11px] font-bold">
                        {item.order || 0}
                      </td>
                      <td className="p-4 max-w-[200px]">
                        <span className="block font-outfit text-sm font-extrabold text-slate-800 leading-snug">
                          {item.question}
                        </span>
                      </td>
                      <td className="p-4 max-w-[250px]">
                        <p className="text-slate-500 font-normal leading-normal text-[11px] line-clamp-3">
                          {item.answer}
                        </p>
                      </td>
                      <td className="p-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          {item.page_slug}
                        </span>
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
