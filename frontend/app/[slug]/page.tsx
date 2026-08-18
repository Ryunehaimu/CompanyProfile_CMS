import { fetchPublicPage } from "@/lib/api";
import { Metadata } from "next";
import { BookOpen, Calendar, HelpCircle, Share2, Sparkles } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const page = await fetchPublicPage(params.slug);
    return {
      title: page.meta_title || `${page.title} | Klinik Amelia Medica`,
      description: page.meta_description || `Baca selengkapnya mengenai ${page.title} di portal Klinik Amelia Medica.`,
    };
  } catch (error) {
    return {
      title: "Halaman Informasi | Klinik Amelia Medica",
      description: "Portal resmi Klinik Amelia Medica.",
    };
  }
}

export default async function DynamicCMSPage({ params }: Props) {
  const { slug } = params;

  if (slug === "home") {
    redirect("/");
  }

  let page;
  try {
    page = await fetchPublicPage(slug);
  } catch (err) {
    console.warn("Unable to fetch page:", err);
  }

  if (!page) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-2 shadow-sm">
          <HelpCircle className="w-8 h-8 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold font-outfit text-slate-800">Halaman Tidak Ditemukan</h1>
        <p className="text-slate-500 max-w-md text-sm">Halaman dengan identifier &quot;{slug}&quot; tidak ditemukan di server.</p>
        <Link href="/" className="mt-4 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white shadow-sm transition-colors text-sm">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto py-8 md:py-16 px-4 md:px-0">
      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-50 border border-teal-200 text-teal-700 mb-6 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
        Portal Klinik Amelia Medica
      </div>

      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-outfit tracking-tight leading-tight mb-6 bg-gradient-to-r from-teal-900 via-teal-800 to-slate-800 bg-clip-text text-transparent">
          {page.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 border-b border-slate-200 pb-6">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-teal-600" />
            Waktu Baca: 3 menit
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-teal-600" />
            Diperbarui: {new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span className="ml-auto flex items-center gap-1.5 cursor-pointer hover:text-teal-700 transition-colors font-medium">
            <Share2 className="w-4 h-4" /> Bagikan
          </span>
        </div>
      </header>

      <div className="text-slate-600 space-y-6 leading-relaxed text-lg font-normal">
        {page.content.split("\n\n").map((paragraph, index) => (
          <p
            key={index}
            className="text-slate-600 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-800 font-bold font-outfit">$1</strong>'),
            }}
          />
        ))}
      </div>
    </article>
  );
}
