import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 flex items-center justify-center mb-6">
        <FileQuestion className="w-8 h-8 text-teal-600 dark:text-teal-400" />
      </div>
      <h1 className="font-outfit font-extrabold text-3xl md:text-4xl text-slate-850 dark:text-slate-100 tracking-tight mb-2">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mb-8">
        Maaf, halaman atau konten medis yang Anda cari tidak tersedia atau tautan telah dipindahkan.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-95 text-white font-bold text-xs md:text-sm shadow-md transition-all font-outfit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Beranda</span>
      </Link>
    </div>
  );
}
