"use client";

import { useState, useMemo } from "react";
import { Doctor } from "@/lib/api";
import { Star, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";

interface DoctorDirectoryClientProps {
  doctors: Doctor[];
}

export default function DoctorDirectoryClient({ doctors }: DoctorDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 4; // 4 doctors per page shows pagination beautifully for 11 doctors

  // 1. Get unique specialties list for filter pills
  const specialties = useMemo(() => {
    const specs = new Set(doctors.map((d) => d.specialty));
    return ["All", ...Array.from(specs)];
  }, [doctors]);

  // 2. Filter doctors based on search query & specialty pill
  const filteredDoctors = useMemo(() => {
    // Reset page back to 1 when filters change
    return doctors.filter((doctor) => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === "All" || doctor.specialty === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, searchQuery, selectedSpecialty]);

  // Reset page to 1 if filter results shrink below the active page index
  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage) || 1;
  const activePage = Math.min(currentPage, totalPages);

  // 3. Slice doctors list to show only the current page items
  const paginatedDoctors = useMemo(() => {
    const startIndex = (activePage - 1) * doctorsPerPage;
    return filteredDoctors.slice(startIndex, startIndex + doctorsPerPage);
  }, [filteredDoctors, activePage, doctorsPerPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Smooth scroll back to doctor list header on page change
      document.getElementById("doctor-directory")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSpecialtySelect = (spec: string) => {
    setSelectedSpecialty(spec);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      
      {/* FILTER & SEARCH PANEL */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Real-time Search input */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search doctors by name or specialty..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50/50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 hover:border-slate-350 dark:hover:border-slate-600 focus:border-teal-500 dark:focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-700 dark:text-slate-200 text-xs outline-none transition-all font-semibold placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
            <Filter className="w-4 h-4 text-teal-600" />
            <span>Filter Departments</span>
          </div>

        </div>

        {/* Dynamic Specialty Pills scrollbox */}
        <div className="flex flex-wrap gap-2 pt-1">
          {specialties.map((spec) => {
            const isSelected = selectedSpecialty === spec;
            return (
              <button
                key={spec}
                type="button"
                onClick={() => handleSpecialtySelect(spec)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  isSelected
                    ? "bg-teal-700 border-teal-700 text-white shadow-sm scale-[1.02]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-750 hover:text-slate-750 dark:hover:text-slate-200"
                }`}
              >
                {spec}
              </button>
            );
          })}
        </div>
      </div>

      {/* DOCTORS GRID VIEW */}
      {paginatedDoctors.length === 0 ? (
        <div className="p-16 text-center text-slate-455 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-sm text-sm font-medium">
          No medical specialists found matching your search parameters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedDoctors.map((doctor: any) => (
            <div
              key={doctor.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col items-center justify-between text-center gap-5 hover:shadow-md hover:border-teal-500/20 transition-all duration-300"
            >
              {/* Doctor Avatar */}
              <div className="w-24 h-24 rounded-full border-4 border-teal-50 dark:border-teal-950 bg-slate-50 dark:bg-slate-850 overflow-hidden shadow-inner shrink-0 relative">
                <img
                  src={doctor.avatar}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Doctor Details */}
              <div className="space-y-1 w-full">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-350 border border-teal-100 dark:border-teal-900/50 uppercase tracking-wider mb-1.5">
                  {doctor.specialty}
                </span>
                
                <h3 className="font-outfit font-extrabold text-base text-slate-850 dark:text-slate-200 leading-tight">
                  {doctor.name}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center justify-center gap-1 mt-1 text-[11.5px] font-bold text-slate-600 dark:text-slate-350">
                  <span className="text-amber-400 font-extrabold">★</span>
                  <span>{doctor.rating}</span>
                  <span className="text-slate-400 dark:text-slate-500 font-normal">({doctor.reviews} reviews)</span>
                </div>
              </div>

              {/* Scheduling Hours */}
              <div className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800/80 rounded-xl p-3 text-[10px] text-slate-500 dark:text-slate-400 text-center font-semibold">
                <span className="text-slate-400 dark:text-slate-500 block uppercase font-bold text-[8px] tracking-wider mb-1">Availability</span>
                <p className="whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-350">{doctor.availability}</p>
              </div>

              <a 
                href={`https://wa.me/628123456789?text=${encodeURIComponent(`Hello HealthLine Pro, I would like to book a consultation appointment with ${doctor.name} for the ${doctor.specialty} department. Please let me know the next available slot!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-sm transition-colors text-center block font-semibold"
              >
                Book Consultation
              </a>
            </div>
          ))}
        </div>
      )}

      {/* PREMIUM PAGINATION INTERACTIVE CONTROLS */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          
          {/* Previous Page Button */}
          <button
            type="button"
            onClick={() => handlePageChange(activePage - 1)}
            disabled={activePage === 1}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 disabled:opacity-40 disabled:hover:bg-white text-slate-500 dark:text-slate-400 font-bold transition-all"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
          </button>

          {/* Individual Page Number Buttons */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const isActive = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-xl border font-bold text-xs transition-all ${
                  isActive
                    ? "bg-teal-700 border-teal-700 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                }`}
              >
                {page}
              </button>
            );
          })}

          {/* Next Page Button */}
          <button
            type="button"
            onClick={() => handlePageChange(activePage + 1)}
            disabled={activePage === totalPages}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 disabled:opacity-40 disabled:hover:bg-white text-slate-500 dark:text-slate-400 font-bold transition-all"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>

        </div>
      )}

    </div>
  );
}
