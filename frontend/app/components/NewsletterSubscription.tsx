"use client";

import { useState } from "react";

export default function NewsletterSubscription() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Terima kasih! Anda telah terdaftar untuk menerima berita kesehatan terupdate kami.");
    setEmail("");
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-md mx-auto relative z-10 pt-2"
    >
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Masukkan Alamat Email Anda..."
        required
        className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-teal-500/30 text-white text-xs font-semibold outline-none focus:bg-white/15 focus:border-teal-400 placeholder-teal-350/60"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-white dark:bg-white hover:bg-slate-100 dark:hover:bg-slate-100 text-teal-950 dark:text-teal-950 font-black text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
      >
        Submit
      </button>
    </form>
  );
}
