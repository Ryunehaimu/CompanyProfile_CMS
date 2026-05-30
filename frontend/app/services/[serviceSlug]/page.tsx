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
  cardiology: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
  laboratory: "https://images.unsplash.com/photo-1579154204601-01588f35116f?q=80&w=800&auto=format&fit=crop",
  radiology: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800&auto=format&fit=crop",
  pediatrics: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
  "general-practice": "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop",
  dermatology: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=800&auto=format&fit=crop",
  ophthalmology: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?q=80&w=800&auto=format&fit=crop",
  orthopedics: "https://images.unsplash.com/photo-1582750433449-6490e28c9f78?q=80&w=800&auto=format&fit=crop"
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop";

// ========================================================
// Dynamic Clinical Equipment list per Service
// ========================================================
const SERVICE_EQUIPMENTS: Record<string, string[]> = {
  cardiology: [
    "High-definition 12-lead ECG Monitor",
    "Color Doppler Echocardiography Scanner",
    "Treadmill Cardiac Stress Testing System",
    "Continuous Holter ECG Recorder"
  ],
  laboratory: [
    "Fully Automated Pathology Blood Analyzer",
    "Real-time Molecular PCR Diagnostic System",
    "High-speed Precision Micro-centrifuges",
    "Sterile Biosafety Flow Hoods"
  ],
  radiology: [
    "High-field Magnetic Resonance Imaging (MRI)",
    "64-slice Ultra-fast Computed Tomography (CT)",
    "Digital Radiographic Scanning Console",
    "Low-radiation Dental OPG X-ray"
  ],
  pediatrics: [
    "Warm Newborn Incubator Station",
    "Neonatal Phototherapy Blue Light Box",
    "Non-contact Digital Pediatric Scopes",
    "Child-friendly Vital Signs Monitor"
  ],
  "general-practice": [
    "Automated Patient Vital Signs Hub",
    "Digital Otoscope & Ophthalmoscope",
    "Portable Point-of-Care Blood Testing",
    "Precision Audiometric Screening System"
  ],
  dermatology: [
    "High-resolution Video Dermatoscope",
    "Precision Cryotherapy Nitrogen Gun",
    "Targeted Narrowband UVB Phototherapy Cabinet",
    "Minor Skin Surgery Laser System"
  ],
  ophthalmology: [
    "Automated Slit Lamp Biomicroscope",
    "Non-contact Air Puff Tonometer",
    "High-resolution Retinal Fundus Camera",
    "Digital Visual Field Analyzer"
  ],
  orthopedics: [
    "High-frequency Joint Ultrasound Scanner",
    "Shockwave Joint Therapy Machine",
    "Precision Orthopedic Fracture Splints",
    "Dynamic Muscle Rehabilitation Rack"
  ]
};

const DEFAULT_EQUIPMENT = [
  "Advanced Diagnostic Screening Instruments",
  "Sterile Patient Consultation Suite",
  "Fully Integrated Digital Health Records Console",
  "Emergency Resuscitation First-aid Kit"
];

// ==========================================
// Dynamic SEO Metadata Generation
// ==========================================
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const services = await fetchPublicServices();
    const service = services.find((s) => s.slug === params.serviceSlug);
    return {
      title: service ? `${service.name} Department Details | HealthLine Pro` : "Clinic Specialty Details",
      description: service?.description || "Explore specialized clinical department guidelines, diagnostics and certified specialists.",
    };
  } catch (error) {
    return {
      title: "Clinic Specialty Details",
      description: "Explore specialized clinical department guidelines.",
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
    console.error("Unable to load clinical directories", err);
  }

  const service = services.find((s) => s.slug === serviceSlug);

  if (!service) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4 py-16">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-2 shadow-sm">
          <Activity className="w-8 h-8 text-red-600 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold font-outfit text-slate-800">Specialty Department Not Found</h1>
        <p className="text-slate-500 max-w-md">We couldn&apos;t retrieve the clinical service ward &quot;{serviceSlug}&quot; from our records.</p>
        <Link href="/services" className="mt-4 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white shadow-sm transition-colors text-sm">
          Back to Specialties
        </Link>
      </div>
    );
  }

  // Mapped Cover Image and Equipments list (prioritizing DB, falling back to static presets)
  const coverImage = service.image_url || SERVICE_IMAGES[service.slug] || DEFAULT_IMAGE;
  
  const equipments = service.equipments
    ? service.equipments.split(",").map(e => e.trim()).filter(Boolean)
    : SERVICE_EQUIPMENTS[service.slug] || DEFAULT_EQUIPMENT;

  // Automatically filter doctors who specialize specifically in this department!
  const departmentDoctors = doctors.filter((doc) => {
    // Normalization check: Dr. Sarah Jenkins (specialty: "Cardiology") matches service.name ("Cardiology")
    // Dermatology matches Dermatology, etc.
    const doctorSpec = doc.specialty.toLowerCase().replace(/[^a-z]+/g, "");
    const serviceName = service.name.toLowerCase().replace(/[^a-z]+/g, "");
    return doctorSpec === serviceName || serviceName.includes(doctorSpec) || doctorSpec.includes(serviceName);
  });

  return (
    <div className="space-y-12 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">
      
      {/* 1. BREADCRUMBS & BACK HEADER */}
      <div className="space-y-2">
        <Link 
          href="/services" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-teal-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Specialties Catalog
        </Link>
        
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link href="/" className="hover:text-slate-600">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-slate-600">Services</Link>
          <span>/</span>
          <span className="text-teal-750 font-bold">{service.name}</span>
        </div>
      </div>

      {/* 2. DUAL HERO HEADER PANEL */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        
        {/* Left Side: Department descriptive panel */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-teal-50 border border-teal-100 text-teal-700 uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-teal-600 animate-pulse" />
              Specialized Ward Operational
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold font-outfit text-slate-800 tracking-tight leading-tight">
              {service.name} Department
            </h1>

            <p className="text-slate-550 text-base md:text-lg leading-relaxed font-semibold">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-100/70 pt-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 mt-0.5">
                <Clock className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Response Route</span>
                <span className="text-xs font-bold text-slate-700">Outpatient Consultation</span>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 mt-0.5">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Location Facility</span>
                <span className="text-xs font-bold text-slate-700">HealthLine Central Wing</span>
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
            Diagnostic & Operational Guidelines
          </h3>
          
          <p className="text-slate-550 text-sm md:text-base leading-relaxed">
            The {service.name} department operates under strict board-certified safety guidelines, combining high-precision physiological assessments with compassionate care. Our clinical facility is fully loaded with state-of-the-art diagnostic consoles to deliver rapid clinical clarity and patient satisfaction.
          </p>

          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block">
              Equipped Laboratory Wards Include:
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-bold text-slate-650">
              {equipments.map((eq, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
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
            <span className="text-[9px] font-bold tracking-widest text-teal-300 uppercase block">Hotline Priority</span>
            <h3 className="font-outfit font-extrabold text-xl">
              Schedule Department Visit
            </h3>
            <p className="text-teal-100/80 text-xs font-normal leading-relaxed">
              Skip queues. Tap below to launch WhatsApp and book a prioritized consultation for the {service.name} department instantly.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-800/40 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-teal-200 uppercase tracking-wider text-[9px]">
              <span>Department Slot Status</span>
              <span>Available Today</span>
            </div>
            <p className="text-teal-50 font-normal leading-relaxed">
              Pathology diagnostic tests and primary physician reviews are cleared within 2 hours. Ample free parking slots are guaranteed.
            </p>
          </div>

          <a
            href={`https://wa.me/628123456789?text=${encodeURIComponent(`Hello HealthLine Pro, I would like to book a consultation session with the ${service.name} department. Please let me know the available time slots!`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-white hover:bg-teal-50 text-teal-950 font-extrabold text-xs text-center block shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Schedule Consultation via WhatsApp
          </a>
        </div>

      </section>

      {/* 4. DYNAMIC FILTERED WARD SPECIALISTS DIRECTORY */}
      <section className="space-y-8">
        
        <div className="border-b border-slate-150 pb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Our Team</span>
          <h3 className="font-outfit font-extrabold text-2xl text-slate-800 tracking-tight">
            Assigned {service.name} Specialists
          </h3>
          <p className="text-slate-500 text-sm">
            Meet the clinical specialists assigned specifically to the {service.name} department.
          </p>
        </div>

        {departmentDoctors.length === 0 ? (
          <div className="p-12 text-center text-slate-400 bg-white border border-slate-200/80 rounded-2xl text-sm font-medium">
            No doctors are currently scheduled for the {service.name} department today. Please contact our coordinator.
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
                    <span className="text-slate-450 font-normal">({doctor.reviews} reviews)</span>
                  </div>
                </div>

                {/* Scheduling */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-[10px] text-slate-500 text-center font-semibold">
                  <span className="text-slate-400 block uppercase font-bold text-[8px] tracking-wider mb-1">Availability</span>
                  <p className="whitespace-pre-line leading-relaxed text-slate-650">{doctor.availability}</p>
                </div>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/628123456789?text=${encodeURIComponent(`Hello HealthLine Pro, I would like to book a consultation appointment with ${doctor.name} for the ${doctor.specialty} department. Please let me know the next available slot!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-teal-705 hover:bg-teal-800 text-white font-bold text-xs shadow-sm transition-colors text-center block"
                >
                  Book Appointment
                </a>
              </div>
            ))}
          </div>
        )}

      </section>

    </div>
  );
}
