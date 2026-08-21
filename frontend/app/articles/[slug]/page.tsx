import { fetchPublicArticle, fetchPublicArticles, fetchPublicSettings, Article } from "@/lib/api";
import { Metadata } from "next";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Sparkles,
  BookOpen,
  ChevronRight,
  Stethoscope,
  Phone
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  try {
    const [article, settings] = await Promise.all([
      fetchPublicArticle(params.slug),
      fetchPublicSettings().catch(() => ({} as Record<string, string>)),
    ]);
    const siteName = settings["company_name"] || "Klinik Amelia Medica";

    return {
      title: `${article.title} | ${siteName}`,
      description: article.excerpt || `Baca artikel kesehatan lengkap tentang ${article.title} dari ${siteName}.`,
      openGraph: {
        title: `${article.title} | ${siteName}`,
        description: article.excerpt || "",
        images: article.image_url ? [article.image_url] : [],
      },
    };
  } catch (e) {
    return {
      title: "Artikel Kesehatan | Klinik Amelia Medica",
    };
  }
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  let article: Article | null = null;
  let settings: Record<string, string> = {};
  let otherArticles: Article[] = [];

  try {
    const [artData, settingsData, allArts] = await Promise.all([
      fetchPublicArticle(params.slug),
      fetchPublicSettings().catch(() => ({} as Record<string, string>)),
      fetchPublicArticles().catch(() => [] as Article[]),
    ]);
    article = artData;
    settings = settingsData;
    otherArticles = allArts.filter(a => a.slug !== params.slug).slice(0, 3);
  } catch (error) {
    notFound();
  }

  if (!article) {
    notFound();
  }

  const companyName = settings["company_name"] || "Klinik Amelia Medica";
  const whatsappNumber = settings["whatsapp_number"] || "628983854000";

  return (
    <div className="space-y-12 max-w-4xl mx-auto py-6 px-4 md:px-0">
      
      {/* 1. BREADCRUMBS & NAVIGATION */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-teal-700 transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-slate-600">Beranda</Link>
          <ChevronRight className="w-3 h-3 text-slate-300" />
          <span className="text-teal-700 font-bold truncate max-w-[200px]">{article.title}</span>
        </div>
      </div>

      {/* 2. ARTICLE HEADER */}
      <header className="space-y-4 text-left">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-teal-50 text-teal-700 border border-teal-100 uppercase tracking-wider">
            {article.category || "Tips Kesehatan"}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold ml-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{article.published_date || "Terbaru"}</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.read_time || "3 Min Baca"}</span>
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-black font-outfit text-slate-850 tracking-tight leading-tight">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-semibold border-l-4 border-teal-600 pl-4 py-1 italic bg-slate-50/60 rounded-r-xl">
            {article.excerpt}
          </p>
        )}
      </header>

      {/* 3. HERO IMAGE */}
      {article.image_url && (
        <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-md border border-slate-200/70 bg-slate-100">
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* 4. ARTICLE CONTENT */}
      <article className="prose prose-slate max-w-none prose-headings:font-outfit prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:text-slate-650 prose-p:leading-relaxed prose-p:text-base prose-strong:text-slate-850 prose-li:text-slate-650 space-y-6 text-slate-700 whitespace-pre-line font-normal leading-relaxed">
        {article.content || article.excerpt}
      </article>

      {/* 5. AUTHOR & MEDICAL REVIEW CARD */}
      <div className="p-6 md:p-8 rounded-3xl bg-teal-50/60 border border-teal-100 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 block">Ditinjau Secara Medis Oleh</span>
            <h4 className="font-outfit font-extrabold text-slate-850 text-base">Tim Dokter &amp; Perawat {companyName}</h4>
            <p className="text-xs text-slate-500 font-medium">Informasi kesehatan terverifikasi dan berpedoman pada standar pelayanan medis.</p>
          </div>
        </div>

        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo ${companyName}, saya membaca artikel *${article.title}* dan ingin berkonsultasi lebih lanjut.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2 whitespace-nowrap transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Phone className="w-4 h-4" />
          <span>Konsultasi Dokter via WA</span>
        </a>
      </div>

      {/* 6. OTHER ARTICLES */}
      {otherArticles.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="font-outfit font-black text-2xl text-slate-850 tracking-tight">
              Artikel Terkait Lainnya
            </h3>
            <Link
              href="/"
              className="text-xs font-bold text-teal-700 hover:text-teal-900 uppercase tracking-wider"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherArticles.map((art) => (
              <Link
                key={art.id}
                href={`/articles/${art.slug}`}
                className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-teal-500/30 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={art.image_url || "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600"}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-white/95 text-teal-700 shadow-xs">
                    {art.category || "Tips Kesehatan"}
                  </span>
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <h4 className="font-outfit font-bold text-slate-800 text-sm leading-snug group-hover:text-teal-700 transition-colors line-clamp-2">
                    {art.title}
                  </h4>
                  <p className="text-slate-500 text-xs line-clamp-2 font-normal">
                    {art.excerpt}
                  </p>
                  <span className="text-[10px] font-bold text-teal-700 pt-2 block">Baca Selengkapnya →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
