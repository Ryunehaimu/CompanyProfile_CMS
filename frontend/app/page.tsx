import { Activity, Beaker, Heart, Layers, Shield, Sparkles, Star, Stethoscope, Users } from "lucide-react";
import Link from "next/link";
import { Service, Doctor, Page, fetchPublicServices, fetchPublicDoctors, fetchPublicPage } from "@/lib/api";
import { Metadata } from "next";
import ServicesSlider from "@/app/components/ServicesSlider";
import DoctorDirectoryClient from "@/app/components/DoctorDirectoryClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await fetchPublicPage("home");
    return {
      title: page.meta_title || "HealthLine Pro | Advanced Medical Clinic & Pharmacy",
      description: page.meta_description || "Providing state-of-the-art clinical clarity and compassionate care. Explore specialized departments and book a consultation with our leading doctors.",
    };
  } catch (error) {
    return {
      title: "HealthLine Pro | Advanced Medical Clinic & Pharmacy",
      description: "Providing state-of-the-art clinical clarity and compassionate care. Explore specialized departments and book a consultation with our leading doctors.",
    };
  }
}

const ICON_MAP: Record<string, any> = {
  Heart: Heart,
  Beaker: Beaker,
  Shield: Shield,
  Stethoscope: Stethoscope,
  Layers: Layers
};

export default async function ClinicHomePage() {
  let services: Service[] = [];
  let doctors: Doctor[] = [];
  let heroPage: Page | null = null;

  try {
    services = await fetchPublicServices();
    doctors = await fetchPublicDoctors();
    heroPage = await fetchPublicPage("home");
  } catch (err) {
    console.warn("Failed to load services, doctors, or hero dynamically.", err);
  }

  // Filter services and doctors based on the selected IDs on the home page CMS record
  if (heroPage) {
    if (heroPage.featured_services) {
      const allowedServiceIds = heroPage.featured_services.split(",").map(Number);
      services = services.filter(s => allowedServiceIds.includes(s.id));
    }
    if (heroPage.featured_doctors) {
      const allowedDoctorIds = heroPage.featured_doctors.split(",").map(Number);
      doctors = doctors.filter(d => allowedDoctorIds.includes(d.id));
    }
  }

  return (
    <div className="space-y-20 py-6">
      
      {/* 1. HERO SECTION (Image 2 Mockup) */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-8 relative">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 uppercase tracking-wider shadow-sm">
            Comprehensive Care
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-outfit text-slate-800 tracking-tight leading-tight">
          {heroPage?.title || "Advanced Medical Services & Specialized Professionals"}
        </h1>
        
        <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {heroPage?.content ? heroPage.content.split("\n\n")[0] : "Providing state-of-the-art clinical clarity and compassionate care. Explore our range of specialized departments and book a consultation with our leading doctors."}
        </p>

        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="/services"
            className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors"
          >
            Explore Services
          </Link>
          <Link
            href="/products"
            className="px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors shadow-sm"
          >
            Visit Pharmacy
          </Link>
        </div>
      </section>

      {/* 2. OUR MEDICAL SERVICES SECTION (Image 2 Mockup Grid) */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
            Our Medical Services
          </h2>
          <div className="w-12 h-1 bg-teal-600 rounded-full mx-auto" />
        </div>

        {/* Services Slider Container */}
        <div className="max-w-6xl mx-auto px-4">
          <ServicesSlider services={services} isPublicRoute={false} />
        </div>
      </section>

      {/* 3. OUR SPECIALIZED DOCTORS SECTION (Image 2 Mockup with client-side filters & pagination!) */}
      <section id="doctor-directory" className="space-y-8 max-w-6xl mx-auto scroll-mt-24">
        
        {/* Section title & Header details */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold font-outfit text-slate-800 tracking-tight">
              Our Specialized Doctors
            </h2>
            <p className="text-slate-500 text-sm">
              Meet our team of board-certified specialists dedicated to providing the highest standard of clinical excellence.
            </p>
          </div>
          <Link
            href="/services"
            className="px-4 py-2 rounded-full border border-slate-300 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            View Full Directory
          </Link>
        </div>

        <DoctorDirectoryClient doctors={doctors} />
      </section>

    </div>
  );
}
