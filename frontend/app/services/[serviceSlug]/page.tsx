import { fetchPublicServices, fetchPublicDoctors, Service, Doctor } from "@/lib/api";
import { ArrowLeft, CheckCircle2, Award, Sparkles, Clock, MapPin, Activity, Stethoscope, Heart, Beaker, Shield, Layers } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: {
    serviceSlug: string;
  };
}

// ========================================================
// Dynamic Stock Images Mappings for Premium Visual Feel!
// ========================================================
const SERVICE_IMAGES: Record<string, string> = {
  "poli-umum": "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop",
  "rumah-khitan": "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
  "poli-gigi": "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?q=80&w=800&auto=format&fit=crop",
  "homecare-gardenia": "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop",
  "perawatan-luka": "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop",
  "pelayanan-ibu-anak": "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
  "beauty-clinic": "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=800&auto=format&fit=crop",
  "physio-pain-clinic": "https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=800&auto=format&fit=crop"
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop";

// ========================================================
// Dynamic Clinical Equipment list per Service
// ========================================================
const SERVICE_EQUIPMENTS: Record<string, string[]> = {
  "poli-umum": [
    "Tensimeter Digital",
    "Stetoskop Littmann",
    "Termometer Inframerah",
    "Alat Cek Gula Darah & Kolesterol"
  ],
  "rumah-khitan": [
    "Klem Khitan Sekali Pakai",
    "Generator Laser Cutter",
    "Alat Suntik Tanpa Jarum",
    "Set Sterilisasi Medis"
  ],
  "poli-gigi": [
    "Dental Unit Chair",
    "Scaler Gigi Ultrasonik",
    "Light Curing Unit",
    "Set Eksplorasi Gigi Steril"
  ],
  "homecare-gardenia": [
    "Tabung Oksigen Portable",
    "Kasur Dekubitus Anti-Luka",
    "Nebulizer Compressor",
    "Pulse Oximeter"
  ],
  "perawatan-luka": [
    "Set Ganti Perban Steril",
    "Balutan Modern Dressing",
    "Cairan Pencuci Luka Khusus",
    "Wound Gel Salep"
  ],
  "pelayanan-ibu-anak": [
    "Timbangan Bayi Digital",
    "Alat Ukur Tinggi Badan Anak",
    "Set Vaksin Cold-chain",
    "Minyak Pijat Bayi Alami"
  ],
  "beauty-clinic": [
    "Mesin Facial Microdermabrasi",
    "Alat Microneedle Derma Pen",
    "Lampu PDT Estetika",
    "Set Peeling Wajah"
  ],
  "physio-pain-clinic": [
    "Alat Terapi Infrared (IRR)",
    "Mesin TENS",
    "Ultrasound Therapy",
    "Bola & Karet Latihan Fisioterapi"
  ]
};

const DEFAULT_EQUIPMENT = [
  "Advanced Diagnostic Screening Instruments",
  "Sterile Patient Consultation Suite",
  "Fully Integrated Digital Health Records Console",
  "Emergency Resuscitation First-aid Kit"
];

interface ServicePackage {
  name: string;
  price: string;
  description: string;
  features: string[];
}

const SERVICE_PACKAGES_MAP: Record<string, ServicePackage[]> = {
  "poli-umum": [
    { name: "Konsultasi Dokter Umum", price: "Rp 75.000", description: "Konsultasi tatap muka dan pemeriksaan fisik dasar oleh dokter umum.", features: ["Pemeriksaan Tanda Vital", "Resep Obat Medis", "Konsultasi Medis 30 Menit"] },
    { name: "Home Visit Dokter Umum", price: "Rp 195.000", description: "Dokter umum datang langsung ke rumah Anda untuk pemeriksaan privat.", features: ["Kunjungan Rumah", "Skrining Kesehatan Dasar", "Bebas Biaya Transportasi Hub"] },
    { name: "Skrining Kesehatan Lengkap", price: "Rp 120.000", description: "Pemeriksaan gula darah, asam urat, dan kolesterol total instan.", features: ["Cek Gula Darah", "Cek Kolesterol", "Cek Asam Urat", "Konsultasi Hasil Tes"] }
  ],
  "rumah-khitan": [
    { name: "Khitan Klem Anak", price: "Rp 1.650.000", description: "Metode klem modern sekali pakai, tanpa jahitan, anak bisa langsung mandi.", features: ["Metode Smart Klamp", "Bebas Jarum Suntik", "Obat Pasca Tindakan", "Gratis Kontrol Pasca Khitan"] },
    { name: "Khitan Laser Anak", price: "Rp 1.850.000", description: "Metode electrocautery / laser minim perdarahan dengan proses penyembuhan cepat.", features: ["Metode Laser Cauter", "Bebas Perban Khusus", "Paket Celana Khitan & Hadiah", "Gratis Kontrol 1x"] },
    { name: "Khitan Dewasa Premium", price: "Rp 2.450.000", description: "Layanan khitan privat dewasa dengan metode stapler / laser estetika tinggi.", features: ["Metode Stapler / Laser", "Privasi Terjamin 100%", "Bebas Nyeri & Jahitan Rapi", "Paket Kontrol & Obat Lengkap"] }
  ],
  "poli-gigi": [
    { name: "Scaling Gigi (Karang Gigi)", price: "Rp 150.000", description: "Pembersihan karang gigi menggunakan alat ultrasonic scaler terbaru.", features: ["Pembersihan Karang Gigi Wajah", "Polishing Gigi", "Konsultasi Kesehatan Mulut"] },
    { name: "Penambalan Gigi Komposit", price: "Rp 250.000", description: "Penambalan lubang gigi menggunakan bahan komposit sewarna gigi alami.", features: ["Tambalan Sinar Komposit", "Pemberian Antiseptik Cavity", "Garansi Tambalan 1 Bulan"] },
    { name: "Pencabutan Gigi Ringan", price: "Rp 200.000", description: "Pencabutan gigi susu anak atau gigi dewasa non-komplikasi dengan anestesi lokal.", features: ["Anestesi Lokal Ringan", "Tindakan Pencabutan Higienis", "Obat Pereda Nyeri & Antibiotik"] }
  ],
  "homecare-gardenia": [
    { name: "Perawat Lansia Harian", price: "Rp 250.000", description: "Pendampingan lansia harian oleh perawat terampil selama 12 jam visit.", features: ["Membantu Mobilisasi & Makan", "Monitoring Tanda Vital Harian", "Pemberian Obat Terjadwal"] },
    { name: "Paket Perawat Lansia Mingguan", price: "Rp 1.500.000", description: "Perawatan lansia intensif di rumah selama 7 hari berturut-turut.", features: ["Pendampingan 12 Jam/Hari", "Latihan Fisik Ringan Pasien", "Konsultasi Dokter Umum 1x/Minggu"] },
    { name: "Paket Perawat Lansia Bulanan", price: "Rp 5.800.000", description: "Layanan asuhan keperawatan lansia penuh selama 30 hari di rumah.", features: ["Perawat Standby 12 Jam/Hari", "Fisioterapi Ringan 2x/Bulan", "Evaluasi Medis Berkala", "Gratis Cek Gula & Tensi"] }
  ],
  "perawatan-luka": [
    { name: "Perawatan Luka Jahitan", price: "Rp 125.000", description: "Perawatan luka jahitan pasca operasi atau cedera ringan menggunakan antiseptik.", features: ["Pembersihan Luka Steril", "Ganti Balutan / Perban", "Edukasi Kebersihan Luka"] },
    { name: "Perawatan Luka Diabetes", price: "Rp 195.000", description: "Perawatan luka gangren diabetes melitus menggunakan balutan modern dressing.", features: ["Debridement Jaringan Mati", "Modern Wound Dressing", "Mengurangi Resiko Amputasi", "Wound Gel Pelembab Luka"] },
    { name: "Ganti Balutan Pasca Operasi", price: "Rp 150.000", description: "Perawatan luka bedah mayor agar terhindar dari infeksi bakteri.", features: ["Sterilisasi Area Luka", "Pemasangan Plester Waterproof", "Angkat Jahitan (jika ada jadwal)"] }
  ],
  "pelayanan-ibu-anak": [
    { name: "Imunisasi Dasar Bayi", price: "Rp 180.000", description: "Imunisasi wajib bayi datang ke rumah tanpa harus mengantre di puskesmas.", features: ["Vaksin Original Cold-chain", "Skrining Tumbuh Kembang", "Edukasi Penanganan KIPI"] },
    { name: "Baby Massage & Spa", price: "Rp 150.000", description: "Pijat relaksasi bayi oleh bidan tersertifikasi untuk meningkatkan nafsu makan.", features: ["Pijat Bayi 45 Menit", "Minyak Pijat Alami Wewangian", "Konsultasi Gizi & Balita"] },
    { name: "Pijat Laktasi Ibu Menyusui", price: "Rp 175.000", description: "Terapi pijat payudara untuk melancarkan produksi ASI bagi ibu pasca melahirkan.", features: ["Pijat Laktasi 60 Menit", "Terapi Kompres Hangat/Dingin", "Konsultasi Bimbingan ASI Eksklusif"] }
  ],
  "beauty-clinic": [
    { name: "Facial Glowing Premium", price: "Rp 250.000", description: "Perawatan wajah mendalam untuk mencerahkan kulit kusam dan mengangkat komedo.", features: ["Double Cleansing & Scrub", "Ekstraksi Komedo Higienis", "Masker Serum Glowing", "PDT Blue/Red Light Therapy"] },
    { name: "Chemical Peeling Acne", price: "Rp 350.000", description: "Pengelupasan kulit ringan dengan bahan kimia khusus untuk meredakan jerawat aktif.", features: ["Acne Cleansing", "Chemical Peeling Serum", "Netralisasi Kulit Wajah", "Masker Soothing Anti-Iritasi"] },
    { name: "Microneedling / Dermapen Wajah", price: "Rp 550.000", description: "Terapi induksi kolagen menggunakan jarum mikro untuk memudarkan scar/bopeng.", features: ["Anestesi Krim Wajah 30 Menit", "Tindakan Dermapen Steril", "Serum EGF Rekonstruksi Kulit", "Gratis Masker Cooling Gel"] }
  ],
  "physio-pain-clinic": [
    { name: "Fisioterapi Stroke", price: "Rp 225.000", description: "Terapi latihan motorik bagi pasien kelumpuhan pasca stroke di rumah.", features: ["Latihan Gerak Pasif/Aktif", "Latihan Keseimbangan & Jalan", "Edukasi Kemandirian Pasien"] },
    { name: "Terapi Nyeri Sendi (Infrared)", price: "Rp 150.000", description: "Penyinaran lampu terapi infrared (IRR) dan terapi stimulasi listrik TENS.", features: ["Penyinaran Infrared 20 Menit", "Stimulasi Listrik TENS", "Massage Terapi Area Nyeri"] },
    { name: "Terapi Cedera Olahraga", price: "Rp 200.000", description: "Rehabilitasi fungsional otot dan sendi pasca cedera saat berolahraga.", features: ["Asesmen Cedera Fisik", "Kinesio Taping (bila perlu)", "Latihan Penguatan Otot"] }
  ]
};

// ==========================================
// Dynamic SEO Metadata Generation
// ==========================================
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const services = await fetchPublicServices();
    const service = services.find((s) => s.slug === params.serviceSlug);
    return {
      title: service ? `Detail Layanan ${service.name} | Salam Homecare` : "Detail Layanan Medis",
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

  try {
    services = await fetchPublicServices();
    doctors = await fetchPublicDoctors();
  } catch (err) {
    console.error("Gagal memuat direktori klinis", err);
  }

  const service = services.find((s) => s.slug === serviceSlug);

  if (!service) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-2 shadow-sm">
          <Activity className="w-8 h-8 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold font-outfit text-slate-800">Layanan Medis Tidak Ditemukan</h1>
        <p className="text-slate-500 max-w-md">Kami tidak dapat menemukan data layanan medis &quot;{serviceSlug}&quot; di database kami.</p>
        <Link href="/" className="mt-4 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white shadow-sm transition-colors text-sm">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  // Mapped Cover Image and Equipments list (prioritizing DB, falling back to static presets)
  const coverImage = service.image_url || SERVICE_IMAGES[service.slug] || DEFAULT_IMAGE;
  
  const equipments = service.equipments
    ? service.equipments.split(",").map(e => e.trim()).filter(Boolean)
    : SERVICE_EQUIPMENTS[service.slug] || DEFAULT_EQUIPMENT;

  const packagesList = (service.packages && service.packages.length > 0)
    ? service.packages
    : (SERVICE_PACKAGES_MAP[service.slug] || []);

  // Automatically filter doctors who specialize specifically in this department!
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
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-650 shrink-0 mt-0.5">
                <Clock className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Jenis Layanan</span>
                <span className="text-xs font-bold text-slate-700">Kunjungan Rumah / Rawat Jalan</span>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-650 shrink-0 mt-0.5">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Lokasi Utama</span>
                <span className="text-xs font-bold text-slate-700">Kantor Hub Salam Homecare</span>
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
        
        {/* Left Side (7 cols): Detailed Department Review & Equipment checklist */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
            Panduan Layanan & Operasional
          </h3>
          
          <p className="text-slate-555 text-sm md:text-base leading-relaxed">
            Layanan {service.name} kami diselenggarakan dengan pengawasan ketat, memadukan kompetensi tenaga medis berlisensi dan kepedulian sepenuh hati langsung di rumah Anda demi kenyamanan pemulihan pasien dan keluarga.
          </p>

          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block">
              Peralatan & Perlengkapan Medis:
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-bold text-slate-650">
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
        </div>

        {/* Right Side (5 cols): Dynamic Action Booking Widget */}
        <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 to-slate-900 text-white p-8 rounded-3xl shadow-md space-y-6">
          <div className="space-y-2">
            <span className="text-[9px] font-bold tracking-widest text-teal-350 uppercase block">Prioritas Hub</span>
            <h3 className="font-outfit font-extrabold text-xl">
              Jadwalkan Kunjungan Medis
            </h3>
            <p className="text-teal-100/80 text-xs font-normal leading-relaxed">
              Tanpa antre. Klik di bawah untuk langsung terhubung ke WhatsApp dan menjadwalkan kunjungan perawat/dokter ke rumah Anda secara instan.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-800/40 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-teal-200 uppercase tracking-wider text-[9px]">
              <span>Status Slot Layanan</span>
              <span>Tersedia Hari Ini</span>
            </div>
            <p className="text-teal-50 font-normal leading-relaxed">
              Jadwal visit perawat dan kesiapan alat medis pendukung dikoordinasikan dalam waktu kurang dari 2 jam.
            </p>
          </div>

          <a
            href={`https://wa.me/628123456789?text=${encodeURIComponent(`Halo Salam Homecare, saya ingin melakukan pemesanan jadwal untuk layanan: *${service.name}*. Mohon dibantu untuk koordinasi jadwal visit perawat.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs text-center block shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Pesan Layanan via WhatsApp
          </a>
        </div>

      </section>

      {/* 3.2. PACKAGES & PRICING WIDGET */}
      {packagesList && packagesList.length > 0 && (
        <section className="space-y-8 border-t border-slate-200/50 pt-10">
          <div className="border-b border-slate-150 pb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Pilihan Paket</span>
            <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
              Paket Layanan & Harga Terjangkau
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
                    <span className="text-[9px] font-black uppercase tracking-widest text-teal-650 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100/50">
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
                    {pkg.features && Array.isArray(pkg.features) ? pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    )) : (typeof pkg.features === "string" ? (pkg.features as string).split(",").map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feature.trim()}</span>
                      </div>
                    )) : null)}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href={`https://wa.me/628123456789?text=${encodeURIComponent(`Halo Salam Homecare, saya ingin memesan Paket: *${pkg.name}* (${pkg.price}) untuk layanan *${service.name}*. Mohon info ketersediaan jadwal.`)}`}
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
                  href={`https://wa.me/628123456789?text=${encodeURIComponent(`Halo Salam Homecare, saya ingin memesan jadwal pemeriksaan bersama dokter spesialis: *${doctor.name}* untuk poli: *${doctor.specialty}*.`)}`}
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

    </div>
  );
}
