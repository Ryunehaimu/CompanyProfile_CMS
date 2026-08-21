"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import {
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { uploadAdminImage } from "@/lib/api";

interface ImageInputWithUploadProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  folder?: "products" | "services" | "doctors" | "banners" | "articles" | "branches" | "general" | string;
  placeholder?: string;
  helpText?: string;
  required?: boolean;
}

const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "image/gif",
  "image/jfif",
  "image/pjpeg",
];

export default function ImageInputWithUpload({
  label = "Image",
  value,
  onChange,
  folder = "general",
  placeholder = "https://example.com/image.jpg",
  helpText,
  required = false,
}: ImageInputWithUploadProps) {
  const [activeMode, setActiveMode] = useState<"upload" | "url">("upload");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setUploadError(null);

    // 1. Format check
    const fileType = file.type.toLowerCase();
    const isImageByExt = /\.(jpg|jpeg|png|webp|avif|svg|gif|jfif)$/i.test(file.name);
    if (!ALLOWED_TYPES.includes(fileType) && !fileType.startsWith("image/") && !isImageByExt) {
      setUploadError("Format file tidak didukung. Harap pilih gambar dengan format JPG, JPEG, PNG, WEBP, AVIF, atau GIF.");
      return;
    }

    // 2. Size check (Max 10 MB)
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(1);
      setUploadError(`Ukuran file (${fileSizeMB} MB) melebihi batas maksimal ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    // 3. Upload to Laravel API
    try {
      setIsUploading(true);
      const res = await uploadAdminImage(file, folder);
      onChange(res.url);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Gagal mengunggah file gambar ke server.";
      setUploadError(msg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const onFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClear = () => {
    onChange("");
    setUploadError(null);
  };

  return (
    <div className="space-y-2.5">
      {/* Label and mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          {label} {required && <span className="text-red-500">*</span>}
        </label>

        {/* Tab mode toggle */}
        <div className="inline-flex bg-slate-100 p-0.5 rounded-lg text-[11px] font-bold shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveMode("upload");
              setUploadError(null);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
              activeMode === "upload"
                ? "bg-white text-teal-700 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Upload className="w-3 h-3 shrink-0" />
            <span>Upload File</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMode("url");
              setUploadError(null);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
              activeMode === "url"
                ? "bg-white text-teal-700 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <LinkIcon className="w-3 h-3 shrink-0" />
            <span>Paste URL</span>
          </button>
        </div>
      </div>

      {/* Error alert */}
      {uploadError && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{uploadError}</span>
          </div>
          <button
            type="button"
            onClick={() => setUploadError(null)}
            className="text-red-500 hover:text-red-700 p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Upload Box Mode */}
      {activeMode === "upload" && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.webp,.avif,.svg,.gif,.jfif,image/*"
            onChange={onFileInputChange}
            className="hidden"
          />

          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => !isUploading && fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
              isDragging
                ? "border-teal-500 bg-teal-50/50 scale-[1.01]"
                : "border-slate-200 hover:border-teal-400 bg-slate-50/50 hover:bg-teal-50/20"
            } ${isUploading ? "opacity-60 pointer-events-none" : ""}`}
          >
            {isUploading ? (
              <div className="py-3 flex flex-col items-center gap-2 text-teal-700">
                <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
                <span className="text-xs font-bold font-mono">Mengunggah ke server... (Maks. 10 MB)</span>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">
                    Klik untuk memilih file atau seret gambar ke sini
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono mt-0.5 block">
                    Mendukung: <strong>JPG, JPEG, PNG, WEBP, AVIF, SVG, GIF</strong> (Maksimal 10 MB)
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* URL Input Mode */}
      {activeMode === "url" && (
        <div className="relative">
          <span className="absolute left-3.5 top-3 text-slate-400">
            <LinkIcon className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 text-slate-800 text-xs outline-none transition-all font-mono"
          />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-2.5 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              title="Clear URL"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Live Image Preview Card */}
      {value && (
        <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-xl border border-slate-200/80 bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={value}
                alt="Uploaded preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-800 line-clamp-1">
                  Gambar Terpilih
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 truncate block max-w-xs sm:max-w-sm">
                {value}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-slate-100 transition-colors"
              title="Open full image"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
              title="Hapus gambar"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {helpText && (
        <span className="text-[11px] text-slate-400 block font-sans">{helpText}</span>
      )}
    </div>
  );
}
