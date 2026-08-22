import { fetchPublicPage, fetchPublicServices, fetchPublicDoctors, fetchPublicFaqs, fetchPublicSettings, Service, Doctor, Faq } from "@/lib/api";
import { Metadata } from "next";
import {
  BookOpen,
  Calendar,
  HelpCircle,
  Share2,
  Sparkles,
  Award,
  Users,
  ShieldCheck,
  Activity,
  Clock,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Beaker,
  Heart,
  Layers,
  Shield,
  Stethoscope,
  Star
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import DoctorDirectoryClient from "@/app/components/DoctorDirectoryClient";
import ServicesSlider from "@/app/components/ServicesSlider";

interface Props {
  params: {
    slug: string;
  };
}

// ==========================================
// Dynamic SEO Metadata Generation
// ==========================================
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const [page, settings] = await Promise.all([
      fetchPublicPage(params.slug),
      fetchPublicSettings().catch(() => ({} as Record<string, string>)),
    ]);
    const siteName = (settings as Record<string, string>)["site_name"] || "Klinik Amelia Medica";

    // Smart auto-generation from content if meta_description is empty
    let autoDesc = "";
    if (page.content) {
      const cleanText = page.content
        .replace(/[#*`_\[\]()]/g, "")
        .replace(/\n+/g, " ")
        .trim();
      autoDesc = cleanText.length > 160 ? cleanText.slice(0, 157) + "..." : cleanText;
    }

    const title = page.meta_title || `${page.title} | ${siteName}`;
    const description = page.meta_description?.trim() || autoDesc || `Informasi lengkap mengenai ${page.title} di ${siteName}.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "website",
      },
    };
  } catch (error) {
    return {
      title: "Klinik Amelia Medica",
      description: "Layanan Medis & Perawatan Kesehatan Profesional Terpadu.",
    };
  }
}

// ==========================================
// Page Render Component
// ==========================================
export default async function DynamicPage({ params }: Props) {
  const { slug } = params;

  if (slug === "home") {
    redirect("/");
  }

  let page;
  let errorMsg = "";
  let settings: Record<string, string> = {};

  try {
    const [pageRes, settingsRes] = await Promise.allSettled([
      fetchPublicPage(slug),
      fetchPublicSettings(),
    ]);
    if (pageRes.status === "fulfilled") page = pageRes.value;
    if (settingsRes.status === "fulfilled") settings = settingsRes.value;
  } catch (err) {
    errorMsg = "Unable to fetch page content. Please try again later.";
  }

  const siteName = settings["site_name"] || "Klinik Amelia Medica";
  const whatsappNumber = settings["whatsapp_number"] || "628983854000";
  const clinicAddress = settings["address"] || "Jl. Raya Penggilingan No. 12, Cakung, Jakarta Timur";
  const clinicPhone = settings["phone"] || settings["whatsapp_number"] || "+62 898-3854-000";
  const clinicEmail = settings["email"] || "info@klinikameliamedica.com";

  if (!page) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-2 shadow-sm">
          <HelpCircle className="w-8 h-8 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold font-outfit text-slate-800">Page Not Found</h1>
        <p className="text-slate-500 max-w-md">We couldn&apos;t retrieve the page &quot;{slug}&quot; from the CMS.</p>
        <Link href="/" className="mt-4 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white shadow-sm transition-colors text-sm">
          Back to Home
        </Link>
      </div>
    );
  }

  // ========================================================
  // PREMIUM CUSTOM LANDING PAGE FOR SERVICES (DOCTORS & CLINICAL DIRECTORY)
  // ========================================================
  if (slug === "services") {
    let servicesList: Service[] = [];
    let doctorsList: Doctor[] = [];
    let faqsList: Faq[] = [];
    try {
      servicesList = await fetchPublicServices();
      doctorsList = await fetchPublicDoctors();
      faqsList = await fetchPublicFaqs("services");
    } catch (err) {
      console.warn("Failed to load services, doctors, or FAQs for directory", err);
    }

    const paragraphs = page.content.split("\n\n").map(p => p.trim()).filter(Boolean);
    const heroText = paragraphs[0] || "Kami menghadirkan layanan medis terintegrasi dan konsultasi dokter terpercaya.";

    return (
      <div className="space-y-16 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white p-8 md:p-16 shadow-xl border border-teal-800/40">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10" />

          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/20 border border-teal-400/30 text-teal-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
              Perawatan Khusus & Keunggulan Medis
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold font-outfit tracking-tight leading-tight bg-gradient-to-r from-white via-white to-teal-100 bg-clip-text text-transparent">
              {page.title}
            </h1>

            <p className="text-teal-100 text-base md:text-lg font-normal leading-relaxed max-w-2xl">
              {heroText}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#clinical-departments"
                className="px-6 py-3 rounded-xl bg-white dark:bg-white text-teal-950 dark:text-teal-950 font-bold text-sm shadow-md hover:bg-teal-50 dark:hover:bg-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Katalog Layanan
              </a>
              <a
                href="#doctor-directory"
                className="px-6 py-3 rounded-xl bg-teal-850 border border-teal-500/30 text-white font-bold text-sm hover:bg-teal-700/80 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Hubungi Dokter
              </a>
            </div>
          </div>
        </section>

        {/* MEDICAL SERVICES GRID SECTION */}
        <section id="clinical-departments" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Layanan Kami</span>
            <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Layanan Keperawatan & Medis Lengkap
            </h2>
            <p className="text-slate-500 text-sm">
              Jelajahi berbagai layanan medis dan asuhan keperawatan modern yang diselenggarakan langsung untuk Anda.
            </p>
          </div>

          <ServicesSlider services={servicesList} isPublicRoute={true} />
        </section>

        {/* CLINICAL SPECIALISTS DOCTOR DIRECTORY */}
        <section id="doctor-directory" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Tenaga Medis Kami</span>
            <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Tenaga Medis & Dokter Berpengalaman
            </h2>
            <p className="text-slate-500 text-sm">
              Hubungi tenaga perawat, bidan, maupun dokter spesialis kami yang siaga memberikan perawatan profesional.
            </p>
          </div>

          <DoctorDirectoryClient doctors={doctorsList} whatsappNumber={whatsappNumber} clinicName={siteName} />
        </section>

        {/* CLINIC PATIENT FAQ SECTION */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-sm space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Bantuan Pasien</span>
            <h2 className="text-2xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto pt-4 text-sm font-semibold">
            {(faqsList && faqsList.length > 0 ? faqsList.map(f => ({ q: f.question, a: f.answer })) : [
              {
                q: "Bagaimana cara memesan layanan home visit?",
                a: "Anda dapat melakukan pemesanan dengan menekan tombol WhatsApp pada setiap halaman paket layanan untuk terhubung langsung dengan koordinator medis kami."
              },
              {
                q: "Apakah perawat yang datang memiliki izin resmi?",
                a: "Ya, seluruh perawat dan bidan kami memiliki Surat Tanda Registrasi (STR) aktif dan lisensi resmi kompetensi dari Kemenkes RI."
              },
              {
                q: "Berapa lama persiapan perawat untuk tiba di rumah?",
                a: "Untuk pemesanan kunjungan reguler perawat akan datang sesuai jadwal. Untuk pemesanan darurat/siaga, koordinasi diselesaikan dalam waktu kurang dari 2 jam."
              },
              {
                q: "Bagaimana sistem pembayaran layanan homecare?",
                a: "Pembayaran dapat dilakukan dengan mudah melalui transfer bank resmi setelah perawat menyelesaikan tindakan kunjungan atau sesuai dengan paket kesepakatan."
              }
            ]).map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 hover:border-teal-500/10 transition-all duration-300 overflow-hidden">
                <h4 className="text-slate-850 font-extrabold text-sm [overflow-wrap:anywhere] break-words">{faq.q}</h4>
                <p className="text-slate-500 text-xs font-normal leading-relaxed [overflow-wrap:anywhere] break-words whitespace-pre-wrap">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  }

  // ========================================================
  // PREMIUM CUSTOM LANDING PAGE FOR COMPANY-PROFILE (ABOUT US)
  // ========================================================
  if (slug === "company-profile") {
    const paragraphs = page.content ? page.content.split("\n\n").map(p => p.trim()).filter(Boolean) : [];
    const heroText = paragraphs[0] || "Menghadirkan pelayanan kesehatan komprehensif, bermutu tinggi, dan terjangkau bagi masyarakat.";
    
    // 1. Visi Misi
    const visionBadge = settings["profile_vision_badge"] || "Tentang Kami";
    const visionTitle = settings["profile_vision_title"] || "Visi & Dedikasi Pelayanan Kami";
    const visionContentRaw = settings["profile_vision_content"] || (paragraphs.length > 1 ? paragraphs.slice(1).join("\n\n") : "");
    const visionParagraphs = visionContentRaw
      ? visionContentRaw.split("\n\n").map(p => p.trim()).filter(Boolean)
      : (paragraphs.length > 1 ? paragraphs.slice(1) : []);
    
    const rawBenefits = settings["profile_vision_benefits"] || 
      "Obat & vitamin bebas bersertifikat resmi BPOM\nPeralatan medis steril standar rumah sakit\nDokter & tenaga medis berlisensi Kemenkes aktif\nLayanan konsultasi dan tindakan medis profesional";
    const visionBenefits = rawBenefits.split("\n").map(b => b.trim()).filter(Boolean);

    // Strip Stats
    const stripStats = [
      { value: settings["profile_stat1_value"] || "15+", label: settings["profile_stat1_label"] || "Tahun Pengalaman", icon: Award },
      { value: settings["profile_stat2_value"] || "10k+", label: settings["profile_stat2_label"] || "Pasien Terawat", icon: Users },
      { value: settings["profile_stat3_value"] || "50+", label: settings["profile_stat3_label"] || "Tenaga Medis Profesional", icon: ShieldCheck },
      { value: settings["profile_stat4_value"] || "24/7", label: settings["profile_stat4_label"] || "Layanan Siaga 24/7", icon: Activity }
    ];

    // 2. Jam Operasional
    const hoursTitle = settings["profile_hours_title"] || "Jam Operasional Layanan";
    const operationalHours = [
      { day: settings["profile_hours_weekday_label"] || "Senin - Jumat", time: settings["profile_hours_weekday_time"] || "08:00 - 21:00 WIB" },
      { day: settings["profile_hours_weekend_label"] || "Sabtu - Minggu", time: settings["profile_hours_weekend_time"] || "08:00 - 20:00 WIB" },
      { day: settings["profile_hours_holiday_label"] || "Hari Libur Nasional", time: settings["profile_hours_holiday_time"] || "Buka (Sesuai Jadwal Siaga)" }
    ];

    // 3. Layanan Konsultasi & Janji Temu
    const consultationTag = settings["profile_consultation_tag"] || "Layanan Konsultasi & Janji Temu";
    const consultationNote = settings["profile_consultation_note"] || "Hubungi staf dan koordinator medis kami secara cepat melalui WhatsApp resmi.";
    const consultationCta = settings["profile_consultation_cta"] || "Hubungi WhatsApp Kami";

    // 4. Fasilitas & Galeri Klinik
    const facilitiesBadge = settings["facilities_badge"] || "Fasilitas Kami";
    const facilitiesTitle = settings["facilities_title"] || "Fasilitas & Galeri Klinik";
    const facilitiesDesc = settings["facilities_description"] || "Kami menghadirkan kenyamanan klinik modern dengan standar kebersihan dan sterilisasi alat medis yang ketat.";
    
    const facilities = [
      {
        title: settings["facility_1_title"] || "Lobi & Resepsionis",
        desc: settings["facility_1_desc"] || "Ruang tunggu yang luas, bersih, dan berpendingin udara demi kenyamanan Anda.",
        img: settings["facility_1_image"] || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: settings["facility_2_title"] || "Ruang Tindakan Medis",
        desc: settings["facility_2_desc"] || "Peralatan medis steril 100% berstandar tinggi untuk tindakan medis minor.",
        img: settings["facility_2_image"] || "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: settings["facility_3_title"] || "Poli Dental Estetika",
        desc: settings["facility_3_desc"] || "Dilengkapi dental unit terbaru dan sistem sterilisasi dental modern.",
        img: settings["facility_3_image"] || "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop"
      },
      {
        title: settings["facility_4_title"] || "Ruang Konsultasi Privat",
        desc: settings["facility_4_desc"] || "Ruangan konsultasi yang nyaman untuk berkonsultasi secara privat dengan dokter.",
        img: settings["facility_4_image"] || "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop"
      }
    ];

    // 5. Lokasi & Alamat Klinik
    const locationBadge = settings["location_badge"] || "Temukan Kami";
    const locationTitle = settings["location_title"] || "Lokasi & Alamat Klinik";
    const locationDesc = settings["location_description"] || `Lokasi ${siteName} berada di posisi strategis untuk memudahkan akses pelayanan kesehatan bagi seluruh masyarakat.`;
    const googleMapsEmbedUrl = settings["google_maps_embed_url"] || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.9248!3d-6.1947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnNDAuOSJTIDEwNsKwNTUnMjkuMyJF!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid";
    const googleMapsUrl = settings["google_maps_url"] || `https://maps.google.com/?q=${encodeURIComponent(siteName + " " + clinicAddress)}`;
    const clinicParkingNote = settings["clinic_parking_note"] || "Tersedia Area Parkir Nyaman & Gratis";

    return (
      <div className="space-y-16 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white p-8 md:p-16 shadow-xl border border-teal-800/40">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10" />

          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/20 border border-teal-400/30 text-teal-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
              Keunggulan Medis Terpercaya
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold font-outfit tracking-tight leading-tight bg-gradient-to-r from-white via-white to-teal-100 bg-clip-text text-transparent">
              {page.title}
            </h1>

            <p className="text-teal-100 text-base md:text-lg font-normal leading-relaxed max-w-2xl">
              {heroText}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/services"
                className="px-6 py-3 rounded-xl bg-white dark:bg-white text-teal-950 dark:text-teal-950 font-bold text-sm shadow-md hover:bg-teal-50 dark:hover:bg-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Spesialis Kami
              </Link>
              <Link
                href="/products"
                className="px-6 py-3 rounded-xl bg-teal-800/60 border border-teal-500/30 text-white font-bold text-sm hover:bg-teal-700/80 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Apotek Online
              </Link>
            </div>
          </div>
        </section>

        {/* CLINICAL STRIP STATS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stripStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm text-center space-y-2 hover:shadow-md hover:border-teal-500/10 transition-all duration-300"
              >
                <div className="mx-auto w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 mb-1">
                  <Icon className="w-5 h-5 shrink-0" />
                </div>
                <div className="font-outfit font-extrabold text-2xl md:text-3xl text-slate-800 tracking-tight">{stat.value}</div>
                <div className="text-slate-450 text-[10px] font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            );
          })}
        </section>

        {/* MISSION & ABOUT US PARAGRAPHS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">{visionBadge}</span>
              <h2 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
                {visionTitle}
              </h2>
            </div>

            <div className="text-slate-600 leading-relaxed space-y-5 text-base md:text-lg">
              {visionParagraphs.length > 0 ? (
                visionParagraphs.map((paragraph, index) => (
                  <p key={index} dangerouslySetInnerHTML={{
                    __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-850 font-bold font-outfit">$1</strong>')
                  }} />
                ))
              ) : (
                <p>
                  Di {siteName}, tim tenaga medis berlisensi kami berkomitmen tinggi memberikan pelayanan kesehatan dan asuhan keperawatan berstandar klinis aman, steril, dan penuh kepedulian untuk Anda dan keluarga.
                </p>
              )}
            </div>

            {/* Quick checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {visionBenefits.map((text, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs md:text-sm text-slate-600 font-semibold">
                  <div className="w-5 h-5 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                    <span className="text-[10px] text-teal-700 font-extrabold">✓</span>
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Info Box Widget */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-teal-50/50 to-emerald-50/20 dark:from-slate-900/90 dark:to-slate-950/80 border border-teal-100/60 dark:border-slate-800/80 p-6 rounded-2xl space-y-6 shadow-sm">
            <h3 className="font-outfit font-extrabold text-lg text-teal-900 dark:text-teal-400 flex items-center gap-2 border-b border-teal-100/40 dark:border-slate-800/50 pb-3">
              <Clock className="w-5 h-5 text-teal-700 dark:text-teal-400 animate-pulse shrink-0" />
              {hoursTitle}
            </h3>

            <div className="divide-y divide-teal-100/50 dark:divide-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-350">
              {operationalHours.map((item, i) => (
                <div key={i} className="py-3 flex justify-between gap-4">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{item.day}</span>
                  <span className="text-teal-800 dark:text-teal-400 font-mono font-bold">{item.time}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-teal-700 text-white space-y-2 text-xs shadow-inner">
              <span className="font-extrabold uppercase tracking-widest block text-[9px] text-teal-300">{consultationTag}</span>
              <p className="font-medium text-teal-50/90 leading-relaxed">{consultationNote}</p>
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold hover:underline pt-1 text-white">
                {consultationCta} <ChevronRight className="w-3.5 h-3.5 text-teal-300" />
              </a>
            </div>
          </div>
        </section>

        {/* FASILITAS & GALERI KLINIK */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">{facilitiesBadge}</span>
            <h2 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight uppercase">
              {facilitiesTitle}
            </h2>
            <p className="text-slate-500 text-sm">
              {facilitiesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, i) => (
              <div
                key={i}
                className="group bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={facility.img}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                  <h3 className="font-outfit font-black text-slate-800 text-sm uppercase tracking-tight group-hover:text-teal-700 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                    {facility.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MAP & LOCATION EXPLANATION SECTION */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">{locationBadge}</span>
            <h2 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
              {locationTitle}
            </h2>
            <p className="text-slate-500 text-sm">
              {locationDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Left: Map Box Embed */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative min-h-[350px] bg-slate-100 flex">
              <iframe
                title="Clinic Location Map"
                src={googleMapsEmbedUrl}
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Right: Location Explanation */}
            <div className="lg:col-span-5 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between space-y-6">

              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
                  <MapPin className="w-5 h-5 shrink-0" />
                </div>

                <h3 className="font-outfit font-extrabold text-xl text-slate-850 leading-tight">
                  {siteName}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                  {clinicAddress}
                </p>

                <div className="space-y-3 pt-2 text-xs font-semibold text-slate-600 border-t border-slate-100/70 pt-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{clinicPhone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{clinicEmail}</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-700">
                    <Clock className="w-4 h-4 text-emerald-600 shrink-0 animate-pulse" />
                    <span>{clinicParkingNote}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons to trigger Directions or Public Navigation */}
              <div className="pt-4 border-t border-slate-100 flex gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center font-bold text-xs text-slate-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Petunjuk Arah
                </a>
              </div>

            </div>

          </div>
        </section>

      </div>
    );
  }

  // ========================================================
  // STANDARD LAYOUT TEMPLATE FOR OTHER DYNAMIC PAGES
  // ========================================================
  return (
    <article className="max-w-4xl mx-auto py-8 md:py-16 px-4 md:px-0">
      {/* Decorative tag */}
      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-50 border border-teal-200 text-teal-700 mb-6 shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
        Portal Layanan {siteName}
      </div>

      {/* Header Section */}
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
            Diperbarui: {new Date().toLocaleDateString("id-ID", { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="ml-auto flex items-center gap-1.5 cursor-pointer hover:text-teal-700 transition-colors font-medium">
            <Share2 className="w-4 h-4" /> Bagikan
          </span>
        </div>
      </header>

      {/* Body Content Section */}
      <div className="text-slate-600 space-y-6 leading-relaxed text-lg font-normal">
        {page.content.split("\n\n").map((paragraph, index) => {
          const trimmed = paragraph.trim();
          // Identify bullet lists or numbered lists
          if (trimmed.startsWith("1.") || trimmed.startsWith("-") || trimmed.startsWith("*")) {
            return (
              <div
                key={index}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 my-6 shadow-sm hover:shadow-md hover:border-teal-500/20 transition-all duration-300"
                dangerouslySetInnerHTML={{
                  __html: paragraph
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-800 font-bold font-outfit">$1</strong>')
                    .replace(/\n/g, "<br/>")
                }}
              />
            );
          }

          return (
            <p
              key={index}
              className="text-slate-600 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-800 font-bold font-outfit">$1</strong>')
              }}
            />
          );
        })}
      </div>
    </article>
  );
}
