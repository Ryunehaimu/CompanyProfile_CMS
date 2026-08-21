import {
  fetchPublicServices,
  fetchPublicDoctors,
  fetchPublicTestimonials,
  fetchPublicSettings,
  Service,
  Doctor,
  Testimonial,
} from "@/lib/api";
import { ArrowLeft, CheckCircle2, Sparkles, Clock, MapPin, Activity, Star } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import ServiceGalleryClient from "@/app/components/ServiceGalleryClient";

export const dynamic = "force-dynamic";

interface Props {
  params: {
    serviceSlug: string;
  };
}

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop";

// ==========================================
// Dynamic SEO Metadata Generation
// ==========================================
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const [services, settings] = await Promise.all([
      fetchPublicServices(),
      fetchPublicSettings(),
    ]);
    const service = services.find((s) => s.slug === params.serviceSlug);
    const companyName = settings["company_name"] || "Klinik Amelia Medica";

    return {
      title: service ? `Detail Layanan ${service.name} | ${companyName}` : "Detail Layanan Medis",
      description: service?.description || "Jelajahi panduan operasional, fasilitas, dan spesialis medis kami.",
    };
  } catch (error) {
    return {
      title: "Detail Layanan Medis",
      description: "Jelajahi panduan operasional, fasilitas, dan spesialis medis kami.",
    };
  }
}

// ==========================================
// Page Render Component
// ==========================================
export default async function ServiceDetailsPage({ params }: Props) {
  const { serviceSlug } = params;

  let services: Service[] = [];
  let doctors: Doctor[] = [];
  let fallbackTestimonials: Testimonial[] = [];
  let siteSettings: Record<string, string> = {};

  try {
    const [resServices, resDoctors, resTestimonials, resSettings] = await Promise.all([
      fetchPublicServices(),
      fetchPublicDoctors(),
      fetchPublicTestimonials(),
      fetchPublicSettings(),
    ]);
    services = resServices;
    doctors = resDoctors;
    fallbackTestimonials = resTestimonials;
    siteSettings = resSettings;
  } catch (err) {
    console.error("Gagal memuat direktori klinis", err);
  }

  const service = services.find((s) => s.slug === serviceSlug);

  const companyName = siteSettings["company_name"] || "Klinik Amelia Medica";
  const defaultWa = siteSettings["whatsapp_number"] || "628983854000";

  if (!service) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-2 shadow-sm">
          <Activity className="w-8 h-8 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold font-outfit text-slate-800">Layanan Medis Tidak Ditemukan</h1>
        <p className="text-slate-550 max-w-md">Kami tidak dapat menemukan data layanan medis &quot;{serviceSlug}&quot; di database kami.</p>
        <Link href="/" className="mt-4 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white shadow-sm transition-colors text-sm">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  // Cover image, equipment list, packages, and gallery loaded dynamically from DB
  const coverImage = service.image_url || DEFAULT_IMAGE;

  const equipments = service.equipments
    ? service.equipments.split(",").map((e) => e.trim()).filter(Boolean)
    : [];

  const packagesList = service.packages || [];

  // Parse gallery images safely (Array, JSON string, or Comma-separated string)
  let galleryImages: string[] = [];
  if (Array.isArray(service.gallery_images)) {
    galleryImages = service.gallery_images.filter(Boolean);
  } else if (typeof service.gallery_images === "string") {
    try {
      const parsed = JSON.parse(service.gallery_images);
      galleryImages = Array.isArray(parsed) ? parsed.filter(Boolean) : [];
    } catch {
      galleryImages = (service.gallery_images as string).split(",").map((s) => s.trim()).filter(Boolean);
    }
  }

  // Active WhatsApp number for this service
  const activeWhatsapp = (service.whatsapp_number || defaultWa).replace(/[^0-9]/g, "");

  // Automatically filter doctors who specialize specifically in this department
  const departmentDoctors = doctors.filter((doc) => {
    const doctorSpec = doc.specialty.toLowerCase().replace(/[^a-z]+/g, "");
    const serviceName = service.name.toLowerCase().replace(/[^a-z]+/g, "");
    return doctorSpec === serviceName || serviceName.includes(doctorSpec) || doctorSpec.includes(serviceName);
  });

  return (
    <div className="space-y-12 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">

      {/* 1. BREADCRUMBS & BACK HEADER */}
      <div className="space-y-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-teal-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Kembali ke Beranda
        </Link>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-slate-600">Beranda</Link>
          <span>/</span>
          <span className="hover:text-slate-600">Layanan</span>
          <span>/</span>
          <span className="text-teal-700 font-bold">{service.name}</span>
        </div>
      </div>

      {/* 2. DUAL HERO HEADER PANEL */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">

        {/* Left Side: Department descriptive panel */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-teal-50 border border-teal-100 text-teal-700 uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-teal-600 animate-pulse" />
              Layanan Spesialis Aktif
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold font-outfit text-slate-800 tracking-tight leading-tight">
              Layanan {service.name}
            </h1>

            <p className="text-slate-555 text-base md:text-lg leading-relaxed font-semibold">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-100/70 pt-6">
            {/* Item 1: Jenis Layanan */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-650 shrink-0 mt-0.5">
                <Clock className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Jenis Layanan</span>
                <span className="text-xs font-bold text-slate-700">
                  {service.service_type || "Kunjungan Rumah / Rawat Jalan"}
                </span>
              </div>
            </div>

            {/* Item 2: Lokasi Utama */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-650 shrink-0 mt-0.5">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Lokasi Utama</span>
                <span className="text-xs font-bold text-slate-700">
                  {service.location || siteSettings["company_address"] || companyName}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Cover Photo frame */}
        <div className="lg:col-span-5 relative min-h-[300px] bg-slate-150">
          <img
            src={coverImage}
            alt={`${service.name} Specialty Ward`}
            className="w-full h-full object-cover absolute inset-0"
          />
        </div>

      </section>

      {/* 3. DIAGNOSTICS & EQUIPMENT SPECIFICATIONS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Side (7 cols): Detailed Department Review & Equipment checklist (Item 3) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
            Panduan Layanan &amp; Operasional
          </h3>

          <p className="text-slate-555 text-sm md:text-base leading-relaxed whitespace-pre-line">
            {service.operational_guide ||
              `Layanan ${service.name} kami diselenggarakan dengan pengawasan ketat, memadukan kompetensi tenaga medis berlisensi dan kepedulian sepenuh hati demi kenyamanan pemulihan pasien dan keluarga.`}
          </p>

          {equipments.length > 0 && (
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block">
                Peralatan &amp; Perlengkapan Medis:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-bold text-slate-655">
                {equipments.map((eq, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-650" />
                    </div>
                    <span>{eq}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side (5 cols): Dynamic Action Booking Widget (Item 4) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 to-slate-900 text-white p-8 rounded-3xl shadow-md space-y-6">
          <div className="space-y-2">
            <span className="text-[9px] font-bold tracking-widest text-teal-350 uppercase block">Prioritas Hub</span>
            <h3 className="font-outfit font-extrabold text-xl">
              {service.booking_title || "Jadwalkan Kunjungan Medis"}
            </h3>
            <p className="text-teal-100/80 text-xs font-normal leading-relaxed">
              {service.booking_note ||
                "Tanpa antre. Klik di bawah untuk langsung terhubung ke WhatsApp dan menjadwalkan kunjungan perawat/dokter ke rumah Anda secara instan."}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-800/40 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-teal-200 uppercase tracking-wider text-[9px]">
              <span>Status Slot Layanan</span>
              <span>{service.booking_status_slot || "Tersedia Hari Ini"}</span>
            </div>
            <p className="text-teal-50 font-normal leading-relaxed">
              {service.booking_estimation ||
                "Jadwal visit perawat dan kesiapan alat medis pendukung dikoordinasikan dalam waktu kurang dari 2 jam."}
            </p>
          </div>

          <a
            href={`https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
              `Halo ${companyName}, saya ingin melakukan pemesanan jadwal untuk layanan: *${service.name}*. Mohon dibantu untuk koordinasi jadwal visit.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs text-center block shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {service.booking_cta_text || "Pesan Layanan via WhatsApp"}
          </a>
        </div>

      </section>

      {/* 3.2. PACKAGES & PRICING WIDGET */}
      {packagesList && packagesList.length > 0 && (
        <section className="space-y-8 border-t border-slate-200/50 pt-10">
          <div className="border-b border-slate-150 pb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Pilihan Paket</span>
            <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
              Paket Layanan &amp; Harga Terjangkau
            </h3>
            <p className="text-slate-500 text-sm">
              Pilih paket layanan keperawatan dan medis yang sesuai dengan kebutuhan perawatan keluarga Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packagesList.map((pkg, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-teal-500/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-black uppercase tracking-widest text-teal-655 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100/50">
                      Paket {i + 1}
                    </span>
                    <h4 className="font-outfit font-black text-slate-800 text-base leading-snug uppercase tracking-tight">
                      {pkg.name}
                    </h4>
                  </div>

                  <div className="py-2 border-t border-b border-slate-100/70">
                    <span className="text-2xl font-black font-outfit text-teal-700 tracking-tight">
                      {pkg.price}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold block mt-0.5">HARGA NETT</span>
                  </div>

                  <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                    {pkg.description}
                  </p>

                  <div className="space-y-2 pt-2 text-[11px] font-bold text-slate-655">
                    {pkg.features && Array.isArray(pkg.features)
                      ? pkg.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-650 shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))
                      : typeof pkg.features === "string"
                      ? (pkg.features as string).split(",").map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-655 shrink-0" />
                            <span>{feature.trim()}</span>
                          </div>
                        ))
                      : null}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href={`https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
                      `Halo ${companyName}, saya ingin memesan Paket: *${pkg.name}* (${pkg.price}) untuk layanan *${service.name}*. Mohon info ketersediaan jadwal.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-black text-xs text-center block shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wider"
                  >
                    Pesan Paket
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. DYNAMIC FILTERED WARD SPECIALISTS DIRECTORY */}
      <section className="space-y-8 border-t border-slate-200/50 pt-10">

        <div className="border-b border-slate-150 pb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Tim Kami</span>
          <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
            Tenaga Medis {service.name}
          </h3>
          <p className="text-slate-500 text-sm">
            Hubungi tenaga medis profesional kami yang bertugas khusus untuk layanan {service.name}.
          </p>
        </div>

        {departmentDoctors.length === 0 ? (
          <div className="p-12 text-center text-slate-400 bg-white border border-slate-200/80 rounded-2xl text-sm font-medium">
            Tidak ada tenaga medis yang terjadwal untuk layanan {service.name} hari ini. Silakan hubungi koordinator kami.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departmentDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col items-center justify-between text-center gap-5 hover:shadow-md hover:border-teal-500/20 transition-all duration-300"
              >
                {/* Doctor Avatar */}
                <div className="w-24 h-24 rounded-full border-4 border-teal-50 bg-slate-50 overflow-hidden shadow-inner shrink-0 relative">
                  <img
                    src={doctor.avatar}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Doctor Metadata */}
                <div className="space-y-1 w-full">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-teal-50 text-teal-700 border border-teal-100 uppercase tracking-wider mb-1.5">
                    {doctor.specialty}
                  </span>

                  <h3 className="font-outfit font-extrabold text-base text-slate-850 leading-tight">
                    {doctor.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1 mt-1 text-[11.5px] font-bold text-slate-650">
                    <span className="text-amber-400 font-extrabold">★</span>
                    <span>{doctor.rating}</span>
                    <span className="text-slate-450 font-normal">({doctor.reviews} ulasan)</span>
                  </div>
                </div>

                {/* Scheduling */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-[10px] text-slate-500 text-center font-semibold">
                  <span className="text-slate-400 block uppercase font-bold text-[8px] tracking-wider mb-1">Jadwal Praktik</span>
                  <p className="whitespace-pre-line leading-relaxed text-slate-650">{doctor.availability}</p>
                </div>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
                    `Halo ${companyName}, saya ingin memesan jadwal pemeriksaan bersama dokter spesialis: *${doctor.name}* untuk poli: *${doctor.specialty}*.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-sm transition-colors text-center block"
                >
                  Hubungi Dokter
                </a>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* 5. GALLERY SECTION (Item 5) */}
      {galleryImages && galleryImages.length > 0 && (
        <section className="space-y-8 border-t border-slate-200/50 pt-10">
          <ServiceGalleryClient images={galleryImages} />
        </section>
      )}

      {/* 6. REVIEWS & FEEDBACK KONSUMEN SECTION */}
      <section className="space-y-8 border-t border-slate-200/50 pt-10">
        <div className="border-b border-slate-150 pb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Ulasan Pasien</span>
          <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
            Review &amp; Feedback Konsumen
          </h3>
          <p className="text-slate-550 text-sm">
            Pendapat jujur dari pasien yang telah menggunakan layanan {service.name} kami.
          </p>
        </div>

        {(() => {
          // Filter testimonials for this specific service
          let serviceTestimonials = service.testimonials || [];

          // Eager fallback filtering or global fallback
          if (serviceTestimonials.length === 0) {
            const matched = fallbackTestimonials.filter((t) => t.service_id === service.id);
            if (matched.length > 0) {
              serviceTestimonials = matched;
            } else {
              // General testimonials fallback (limit to 3 for clean layout)
              serviceTestimonials = fallbackTestimonials.slice(0, 3);
            }
          }

          if (serviceTestimonials.length === 0) {
            return (
              <div className="p-12 text-center text-slate-400 bg-white border border-slate-200/80 rounded-2xl text-sm font-medium">
                Belum ada ulasan untuk layanan ini.
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {serviceTestimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md hover:border-teal-500/20 transition-all duration-300"
                >
                  <div className="space-y-3">
                    {/* Stars Rating */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < testimonial.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-200 fill-slate-200"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-slate-600 text-xs md:text-sm font-normal italic leading-relaxed">
                      &quot;{testimonial.content}&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <div>
                      <h4 className="font-outfit font-extrabold text-slate-800 uppercase tracking-tight text-[11px]">
                        {testimonial.name}
                      </h4>
                      {testimonial.role && (
                        <span className="text-[9px] text-slate-400 font-bold block">{testimonial.role}</span>
                      )}
                    </div>

                    {testimonial.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[8px] font-bold bg-teal-50 text-teal-700 border border-teal-100 uppercase tracking-wide">
                        {testimonial.badge}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </section>

    </div>
  );
}
