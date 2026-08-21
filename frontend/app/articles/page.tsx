import { fetchPublicArticles, fetchPublicSettings, Article } from "@/lib/api";
import { Metadata } from "next";
import { Newspaper, ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchPublicSettings().catch(() => ({} as Record<string, string>));
  const siteName = settings["company_name"] || "Klinik Amelia Medica";
  return {
    title: `Artikel & Informasi Medis | ${siteName}`,
    description: `Kumpulan artikel, tips kesehatan, dan panduan medis terpercaya dari tim dokter dan tenaga medis ${siteName}.`,
  };
}

export default async function ArticlesIndexPage() {
  let articles: Article[] = [];
  let settings: Record<string, string> = {};

  try {
    const [articlesData, settingsData] = await Promise.allSettled([
      fetchPublicArticles(),
      fetchPublicSettings(),
    ]);

    if (articlesData.status === "fulfilled") articles = articlesData.value;
    if (settingsData.status === "fulfilled") settings = settingsData.value;
  } catch (err) {
    console.error("Failed to load articles", err);
  }

  const badgeText = settings["articles_section_badge"] || "Informasi Medis";
  const titleText = settings["articles_section_title"] || "Artikel Kesehatan Terbaru";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-2xl mx-auto pt-4">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200/50 dark:border-teal-900/40 uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            {badgeText}
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black font-outfit text-slate-800 dark:text-slate-100 tracking-tight leading-tight uppercase">
          {titleText}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-semibold leading-relaxed">
          Temukan tips perawatan kesehatan di rumah, panduan klinis, dan informasi medis terpercaya yang disusun oleh tim dokter dan perawat profesional kami.
        </p>
      </div>

      {/* Articles Grid */}
      {articles.length === 0 ? (
        <div className="p-16 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 font-semibold text-sm">
          Belum ada artikel kesehatan yang dipublikasikan saat ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={article.image_url || "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600"}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-white/95 dark:bg-slate-900/95 text-teal-700 dark:text-teal-400 shadow-sm border border-slate-200/50 dark:border-slate-800/50">
                  {article.category || "Tips Kesehatan"}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.published_date || "Terbaru"}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.read_time || "3 Min Baca"}
                    </span>
                  </div>
                  <h2 className="font-outfit font-black text-slate-800 dark:text-slate-100 text-base md:text-lg leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors uppercase tracking-tight line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-black text-teal-700 dark:text-teal-400 group-hover:text-teal-900 dark:group-hover:text-teal-300 transition-colors">
                  <span>Baca Artikel Lengkap</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
