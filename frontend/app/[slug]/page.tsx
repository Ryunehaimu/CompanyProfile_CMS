import { fetchPublicPage, fetchPublicServices, fetchPublicDoctors, Service, Doctor } from "@/lib/api";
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
    const page = await fetchPublicPage(params.slug);
    return {
      title: page.meta_title || `${page.title} | CMS Profile`,
      description: page.meta_description || `Learn more about ${page.title} on the official CMS Profile portal.`,
      openGraph: {
        title: page.meta_title || page.title,
        description: page.meta_description,
        type: "website",
      }
    };
  } catch (error) {
    return {
      title: "CMS Profile Dynamic Page",
      description: "Company Profile and custom CMS website.",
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

  try {
    page = await fetchPublicPage(slug);
  } catch (err) {
    errorMsg = "Unable to fetch page content. Please try again later.";
  }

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
    try {
      servicesList = await fetchPublicServices();
      doctorsList = await fetchPublicDoctors();
    } catch (err) {
      console.warn("Failed to load services or doctors for directory", err);
    }

    const ICON_MAP: Record<string, any> = {
      Heart: Heart,
      Beaker: Beaker,
      Shield: Shield,
      Stethoscope: Stethoscope,
      Layers: Layers
    };

    const paragraphs = page.content.split("\n\n").map(p => p.trim()).filter(Boolean);
    const heroText = paragraphs[0] || "We offer comprehensive full-scale medical services across multiple specialties.";

    return (
      <div className="space-y-16 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">
        
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white p-8 md:p-16 shadow-xl border border-teal-800/40">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10" />
          
          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/20 border border-teal-400/30 text-teal-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
              Specialized Care & Medical Excellence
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
                className="px-6 py-3 rounded-xl bg-white text-teal-950 font-bold text-sm shadow-md hover:bg-teal-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Clinical Specialties
              </a>
              <a
                href="#doctor-directory"
                className="px-6 py-3 rounded-xl bg-teal-850 border border-teal-500/30 text-white font-bold text-sm hover:bg-teal-700/80 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Meet the Doctors
              </a>
            </div>
          </div>
        </section>

        {/* MEDICAL SERVICES GRID SECTION */}
        <section id="clinical-departments" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Our Departments</span>
            <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Comprehensive Clinical Specialties
            </h2>
            <p className="text-slate-500 text-sm">
              Explore our range of fully equipped diagnostic and therapeutic clinic wards staffed by certified healthcare professionals.
            </p>
          </div>

          <ServicesSlider services={servicesList} isPublicRoute={true} />
        </section>

        {/* CLINICAL SPECIALISTS DOCTOR DIRECTORY */}
        <section id="doctor-directory" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-655">Our Specialists</span>
            <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Board-Certified Clinical Doctors
            </h2>
            <p className="text-slate-500 text-sm">
              Schedule direct medical appointments with our leading medical specialists. High patient satisfaction guaranteed.
            </p>
          </div>

          <DoctorDirectoryClient doctors={doctorsList} />
        </section>

        {/* CLINIC PATIENT FAQ SECTION */}
        <section className="bg-white border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-sm space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Patient Support</span>
            <h2 className="text-2xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Frequently Asked Clinic Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto pt-4 text-sm font-semibold">
            {[
              {
                q: "How can I book an appointment with a specialist?",
                a: "You can book directly by calling our priority care receptionist desk at +62 (21) 555-8899 or click the 'Book Consultation' action on the doctor cards above to launch outbound dial routes."
              },
              {
                q: "Are the services covered by national clinical insurance?",
                a: "Yes, our outpatient treatments, pathology lab diagnostics, and specialized pediatric care departments support major local health insurance schemes. Confirm with your coordinator upon checking in."
              },
              {
                q: "Can I receive pharmacy home delivery for prescriptions?",
                a: "Absolutely. Any clinical prescription issued by our doctors is integrated with the pharmacy portal. Outbound Tokopedia shipping is organized instantly."
              },
              {
                q: "How fast can I get diagnostic laboratory results?",
                a: "Standard diagnostic routine reports are delivered to your secure digital record within 2 to 4 hours. Special path screenings are cleared within 24 hours max."
              }
            ].map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 hover:border-teal-500/10 transition-all duration-300">
                <h4 className="text-slate-850 font-extrabold text-sm">{faq.q}</h4>
                <p className="text-slate-500 text-xs font-normal leading-relaxed">{faq.a}</p>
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
    const paragraphs = page.content.split("\n\n").map(p => p.trim()).filter(Boolean);
    const heroText = paragraphs[0] || "Providing state-of-the-art clinical clarity and compassionate care.";
    const visionParagraphs = paragraphs.slice(1);

    return (
      <div className="space-y-16 py-4 md:py-8 text-slate-700 max-w-6xl mx-auto">
        
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white p-8 md:p-16 shadow-xl border border-teal-800/40">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-2xl pointer-events-none -z-10" />
          
          <div className="max-w-3xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-500/20 border border-teal-400/30 text-teal-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
              Established Clinical Excellence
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
                className="px-6 py-3 rounded-xl bg-white text-teal-950 font-bold text-sm shadow-md hover:bg-teal-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Our Specialists
              </Link>
              <Link
                href="/products"
                className="px-6 py-3 rounded-xl bg-teal-800/60 border border-teal-500/30 text-white font-bold text-sm hover:bg-teal-700/80 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Browse Pharmacy
              </Link>
            </div>
          </div>
        </section>

        {/* CLINICAL STRIP STATS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { value: "15+", label: "Years Experience", icon: Award },
            { value: "10k+", label: "Patients Treated", icon: Users },
            { value: "50+", label: "Medical Specialists", icon: ShieldCheck },
            { value: "24/7", label: "Emergency Ward", icon: Activity }
          ].map((stat, i) => {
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
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Overview</span>
              <h2 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
                Our Vision & Compassionate Care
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
                  At HealthLine Pro, our team of board-certified specialists is dedicated to providing the highest standard of clinical excellence. We pair top-tier medical expertise with modern, secure digital health records to keep our patients safe, healthy, and happy.
                </p>
              )}
            </div>

            {/* Quick checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {[
                "Molecularly distilled, mercury-free OTCs",
                "Advanced path lab screenings & diagnostics",
                "Compassionate board-certified specialists",
                "Rapid digital health records management"
              ].map((text, i) => (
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
          <div className="lg:col-span-5 bg-gradient-to-tr from-teal-50/50 to-emerald-50/20 border border-teal-100/60 p-6 rounded-2xl space-y-6 shadow-sm">
            <h3 className="font-outfit font-extrabold text-lg text-teal-900 flex items-center gap-2 border-b border-teal-100/40 pb-3">
              <Clock className="w-5 h-5 text-teal-700 animate-pulse shrink-0" />
              Patient Care Hours
            </h3>
            
            <div className="divide-y divide-teal-100/50 text-xs font-semibold text-slate-700">
              {[
                { day: "Monday - Friday", time: "08:00 AM - 08:00 PM" },
                { day: "Saturday", time: "09:00 AM - 05:00 PM" },
                { day: "Sunday & Holidays", time: "Closed (Emergency Desk Only)" }
              ].map((item, i) => (
                <div key={i} className="py-3 flex justify-between gap-4">
                  <span className="font-bold text-slate-600">{item.day}</span>
                  <span className="text-teal-800 font-mono font-bold">{item.time}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-teal-700 text-white space-y-2 text-xs shadow-inner">
              <span className="font-extrabold uppercase tracking-widest block text-[9px] text-teal-300">Emergency Desk</span>
              <p className="font-medium text-teal-50/90 leading-relaxed">Our primary response clinical trauma ward operates 24/7. Call our medical coordinator route instantly.</p>
              <a href="tel:911" className="inline-flex items-center gap-1 font-bold hover:underline pt-1 text-white">
                Call Emergency Line <ChevronRight className="w-3.5 h-3.5 text-teal-300" />
              </a>
            </div>
          </div>
        </section>

        {/* MAP & LOCATION EXPLANATION SECTION */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-650">Find Us</span>
            <h2 className="font-outfit font-extrabold text-3xl text-slate-800 tracking-tight">
              Our Medical Center Location
            </h2>
            <p className="text-slate-500 text-sm">
              We are located in a highly accessible central avenue with state-of-the-art diagnostic facilities and dedicated parking slots.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Map Box Embed */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative min-h-[350px] bg-slate-100 flex">
              <iframe
                title="Clinic Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24584283856!2d106.78915578768058!3d-6.22974648792015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e845c48b77%3A0x6b19ebc1c73ec48e!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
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
                  HealthLine Central Complex
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                  Jl. Jenderal Sudirman Kav. 21-22, Kuningan, Setiabudi, Jakarta Selatan, DKI Jakarta 12920.
                </p>

                <div className="space-y-3 pt-2 text-xs font-semibold text-slate-600 border-t border-slate-100/70 pt-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>+62 (21) 555-8899</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>support@healthlinepro.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-700">
                    <Clock className="w-4 h-4 text-emerald-600 shrink-0 animate-pulse" />
                    <span>Ample Free Patient Parking Available</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons to trigger Directions or Public Navigation */}
              <div className="pt-4 border-t border-slate-100 flex gap-3">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center font-bold text-xs text-slate-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Get Directions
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
        HealthLine Pro Clinic Portal
      </div>

      {/* Header Section */}
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-outfit tracking-tight leading-tight mb-6 bg-gradient-to-r from-teal-900 via-teal-800 to-slate-800 bg-clip-text text-transparent">
          {page.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 border-b border-slate-200 pb-6">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-teal-600" />
            Reading time: 3 min
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-teal-600" />
            Updated: {new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="ml-auto flex items-center gap-1.5 cursor-pointer hover:text-teal-700 transition-colors font-medium">
            <Share2 className="w-4 h-4" /> Share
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
