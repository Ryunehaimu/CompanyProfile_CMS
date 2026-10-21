export interface Page {
  id: number;
  slug: string;
  title: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  featured_services?: string;
  featured_doctors?: string;
  company_name?: string;
  logo_icon?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  tokopedia_url?: string;
  shopee_url?: string;
  meta_title?: string;
  meta_description?: string;
  price?: string;
  category?: string;
  stock_status?: string;
  publish_portal?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  products_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Navigation {
  id: number;
  label: string;
  url: string;
  order: number;
  created_at?: string;
  updated_at?: string;
}

export interface ServicePackage {
  name: string;
  price: string;
  description: string;
  features: string[];
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  is_wide?: boolean | number;
  image_url?: string;
  equipments?: string;
  packages?: ServicePackage[];
  gallery_images?: string[];
  service_type?: string;
  location?: string;
  operational_guide?: string;
  booking_title?: string;
  booking_note?: string;
  booking_status_slot?: string;
  booking_estimation?: string;
  booking_cta_text?: string;
  whatsapp_number?: string;
  testimonials?: Testimonial[];
  created_at?: string;
  updated_at?: string;
}

export interface PromoBanner {
  id: number;
  title: string;
  subtitle?: string;
  price: string;
  original_price?: string;
  badge?: string;
  description?: string;
  benefits?: string[];
  gradient?: string;
  icon?: string;
  button_text?: string;
  image_url?: string;
  service_id?: number | null;
  service?: { id: number; name: string; slug: string } | null;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role?: string;
  rating: number;
  content: string;
  badge?: string;
  service_id?: number | null;
  service?: Service;
  created_at?: string;
  updated_at?: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  page_slug: string;
  order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating?: number | string;
  reviews?: number;
  availability?: string;
  avatar?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  category?: string;
  read_time?: string;
  excerpt?: string;
  content?: string;
  image_url?: string;
  is_published?: boolean;
  published_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Branch {
  id: number;
  city_id: string;
  name: string;
  island: string;
  address: string;
  phone: string;
  hours: string;
  active_staff: number;
  coord_x: number;
  coord_y: number;
  order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSetting {
  id: number;
  key: string;
  value?: string;
  label?: string;
  group?: string;
  created_at?: string;
  updated_at?: string;
}

export interface DashboardStats {
  counts: {
    pages: number;
    products: number;
    published_products: number;
    services: number;
    doctors: number;
    promo_banners: number;
    testimonials: number;
    average_rating: number;
    faqs: number;
    navigations: number;
    articles: number;
    branches: number;
    settings: number;
  };
  recent: {
    pages: Array<{ id: number; title: string; slug: string; updated_at?: string }>;
    products: Array<{ id: number; name: string; price?: string; stock_status?: string; updated_at?: string }>;
    services: Array<{ id: number; name: string; slug: string; updated_at?: string }>;
    testimonials: Array<{ id: number; name: string; rating: number; role?: string; updated_at?: string }>;
  };
  system: {
    db_driver: string;
    db_database: string;
    db_status: string;
    php_version: string;
    laravel_version: string;
    environment: string;
    server_time: string;
    jwt_auth: string;
  };
}

export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    // When running in client browser on production domain
    if (window.location.hostname.includes("klinikameliamedika.com")) {
      return "https://api.klinikameliamedika.com/api";
    }
  }
  // If explicitly configured with a non-ddev URL
  if (
    process.env.NEXT_PUBLIC_API_URL &&
    !process.env.NEXT_PUBLIC_API_URL.includes("ddev.site")
  ) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (process.env.NODE_ENV === "production") {
    return "https://api.klinikameliamedika.com/api";
  }
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
}

// Convert standard technical / Laravel validation messages to clear human-friendly Indonesian
export function toHumanFriendlyErrorMessage(msg: string): string {
  if (!msg) return "Terjadi kendala pada sistem. Silakan coba beberapa saat lagi.";
  const lower = msg.toLowerCase();

  if (lower.includes("tokopedia url") || lower.includes("tokopedia_url")) {
    return "Link Tokopedia tidak valid.";
  }
  if (lower.includes("shopee url") || lower.includes("shopee_url")) {
    return "Link Shopee tidak valid.";
  }
  if (
    lower.includes("slug has already been taken") ||
    lower.includes("slug sudah digunakan") ||
    lower.includes("slug ini sudah dipakai")
  ) {
    return "Slug URL ini sudah digunakan oleh data lain. Gunakan judul atau slug yang berbeda.";
  }
  if (lower.includes("name field is required") || lower.includes("nama wajib diisi")) {
    return "Nama wajib diisi.";
  }
  if (lower.includes("title field is required") || lower.includes("judul wajib diisi")) {
    return "Judul wajib diisi.";
  }
  if (lower.includes("image url") && lower.includes("valid url")) {
    return "Link foto atau gambar tidak valid.";
  }
  if (lower.includes("price field is required") || lower.includes("harga wajib diisi")) {
    return "Harga wajib diisi.";
  }
  if (lower.includes("description field is required") || lower.includes("deskripsi wajib diisi")) {
    return "Deskripsi wajib diisi.";
  }
  if (lower.includes("unauthenticated") || lower.includes("token not provided")) {
    return "Sesi login telah berakhir. Silakan login kembali.";
  }
  return msg;
}

// Helper for standard JSON fetching with Bearer JWT Auth Header
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${endpoint}`;
  
  let authHeader: Record<string, string> = {};
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("admin_token");
    if (token) {
      authHeader["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    ...options,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...authHeader,
      ...(options?.headers || {}),
    },
  });

  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      localStorage.removeItem("admin_last_activity");
      window.location.href = "/admin/login";
    }

    let errorMessage = `API error ${res.status}: ${res.statusText}`;
    try {
      const errorJson = await res.json();
      if (errorJson) {
        if (errorJson.errors && typeof errorJson.errors === "object") {
          const messages = Object.values(errorJson.errors).flat().join(" ");
          errorMessage = messages || errorJson.message || errorMessage;
        } else if (errorJson.message) {
          errorMessage = errorJson.message;
        }
      }
    } catch {
      // JSON parsing failed, keep fallback
    }

    throw new Error(toHumanFriendlyErrorMessage(errorMessage));
  }

  const json = await res.json();
  return json.data as T;
}

// ==========================================
// Public API Operations (Direct DB)
// ==========================================

export async function fetchPublicPage(slug: string): Promise<Page> {
  return await apiFetch<Page>(`/pages/${slug}`);
}

export async function fetchPublicProducts(): Promise<Product[]> {
  return await apiFetch<Product[]>("/products");
}

export async function fetchPublicProductCategories(): Promise<ProductCategory[]> {
  return await apiFetch<ProductCategory[]>("/product-categories");
}

export async function fetchPublicNavigations(): Promise<Navigation[]> {
  return await apiFetch<Navigation[]>("/navigations");
}

export async function fetchPublicServices(): Promise<Service[]> {
  return await apiFetch<Service[]>("/services");
}

export async function fetchPublicDoctors(): Promise<Doctor[]> {
  return await apiFetch<Doctor[]>("/doctors");
}

export async function fetchPublicPromoBanners(): Promise<PromoBanner[]> {
  return await apiFetch<PromoBanner[]>("/promo-banners");
}

export async function fetchPublicTestimonials(): Promise<Testimonial[]> {
  return await apiFetch<Testimonial[]>("/testimonials");
}

export async function fetchPublicFaqs(pageSlug: string = "services"): Promise<Faq[]> {
  return await apiFetch<Faq[]>(`/faqs?page_slug=${pageSlug}`);
}

export async function fetchPublicArticles(): Promise<Article[]> {
  return await apiFetch<Article[]>("/articles");
}

export async function fetchPublicArticle(slug: string): Promise<Article> {
  return await apiFetch<Article>(`/articles/${slug}`);
}

export async function fetchPublicBranches(): Promise<Branch[]> {
  return await apiFetch<Branch[]>("/branches");
}

export async function fetchPublicSettings(): Promise<Record<string, string>> {
  const res = await fetch(`${getApiBaseUrl()}/settings`, { cache: "no-store" });
  if (!res.ok) return {};
  const json = await res.json();
  return json.keyValue || {};
}

// ==========================================
// Admin Operations (Protected with JWT)
// ==========================================

export async function fetchAdminPages(): Promise<Page[]> {
  return await apiFetch<Page[]>("/admin/pages");
}

export async function fetchAdminPage(id: number | string): Promise<Page> {
  return await apiFetch<Page>(`/admin/pages/${id}`);
}

export async function updateAdminPage(id: number | string, data: Partial<Page>): Promise<Page> {
  return await apiFetch<Page>(`/admin/pages/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function createAdminPage(data: Partial<Page>): Promise<Page> {
  return await apiFetch<Page>("/admin/pages", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminPage(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/pages/${id}`, {
    method: "DELETE",
  });
}

export async function fetchAdminProducts(): Promise<Product[]> {
  return await apiFetch<Product[]>("/admin/products");
}

export async function fetchAdminProduct(id: number | string): Promise<Product> {
  return await apiFetch<Product>(`/admin/products/${id}`);
}

export async function updateAdminProduct(id: number | string, data: Partial<Product>): Promise<Product> {
  return await apiFetch<Product>(`/admin/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function createAdminProduct(data: Partial<Product>): Promise<Product> {
  return await apiFetch<Product>("/admin/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminProduct(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/products/${id}`, {
    method: "DELETE",
  });
}

// Product Categories Admin
export async function fetchAdminProductCategories(): Promise<ProductCategory[]> {
  return await apiFetch<ProductCategory[]>("/admin/product-categories");
}

export async function fetchAdminProductCategory(id: number | string): Promise<ProductCategory> {
  return await apiFetch<ProductCategory>(`/admin/product-categories/${id}`);
}

export async function createAdminProductCategory(data: Partial<ProductCategory>): Promise<ProductCategory> {
  return await apiFetch<ProductCategory>("/admin/product-categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAdminProductCategory(id: number | string, data: Partial<ProductCategory>): Promise<ProductCategory> {
  return await apiFetch<ProductCategory>(`/admin/product-categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminProductCategory(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/product-categories/${id}`, {
    method: "DELETE",
  });
}

// Navigations Admin
export async function fetchAdminNavigations(): Promise<Navigation[]> {
  return await apiFetch<Navigation[]>("/admin/navigations");
}

export async function fetchAdminNavigation(id: number | string): Promise<Navigation> {
  return await apiFetch<Navigation>(`/admin/navigations/${id}`);
}

export async function createAdminNavigation(data: Partial<Navigation>): Promise<Navigation> {
  return await apiFetch<Navigation>("/admin/navigations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAdminNavigation(id: number | string, data: Partial<Navigation>): Promise<Navigation> {
  return await apiFetch<Navigation>(`/admin/navigations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminNavigation(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/navigations/${id}`, {
    method: "DELETE",
  });
}

// Services Admin
export async function fetchAdminServices(): Promise<Service[]> {
  return await apiFetch<Service[]>("/admin/services");
}

export async function fetchAdminService(id: number | string): Promise<Service> {
  return await apiFetch<Service>(`/admin/services/${id}`);
}

export async function createAdminService(data: Partial<Service>): Promise<Service> {
  return await apiFetch<Service>("/admin/services", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAdminService(id: number | string, data: Partial<Service>): Promise<Service> {
  return await apiFetch<Service>(`/admin/services/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminService(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/services/${id}`, {
    method: "DELETE",
  });
}

// Doctors Admin
export async function fetchAdminDoctors(): Promise<Doctor[]> {
  return await apiFetch<Doctor[]>("/admin/doctors");
}

export async function fetchAdminDoctor(id: number | string): Promise<Doctor> {
  return await apiFetch<Doctor>(`/admin/doctors/${id}`);
}

export async function createAdminDoctor(data: Partial<Doctor>): Promise<Doctor> {
  return await apiFetch<Doctor>("/admin/doctors", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAdminDoctor(id: number | string, data: Partial<Doctor>): Promise<Doctor> {
  return await apiFetch<Doctor>(`/admin/doctors/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminDoctor(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/doctors/${id}`, {
    method: "DELETE",
  });
}

// Banners Admin
export async function fetchAdminPromoBanners(): Promise<PromoBanner[]> {
  return await apiFetch<PromoBanner[]>("/admin/promo-banners");
}
export async function fetchAdminPromoBanner(id: number | string): Promise<PromoBanner> {
  return await apiFetch<PromoBanner>(`/admin/promo-banners/${id}`);
}
export async function createAdminPromoBanner(data: Partial<PromoBanner>): Promise<PromoBanner> {
  return await apiFetch<PromoBanner>("/admin/promo-banners", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export async function updateAdminPromoBanner(id: number | string, data: Partial<PromoBanner>): Promise<PromoBanner> {
  return await apiFetch<PromoBanner>(`/admin/promo-banners/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export async function deleteAdminPromoBanner(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/promo-banners/${id}`, {
    method: "DELETE",
  });
}

// Testimonials Admin
export async function fetchAdminTestimonials(): Promise<Testimonial[]> {
  return await apiFetch<Testimonial[]>("/admin/testimonials");
}
export async function fetchAdminTestimonial(id: number | string): Promise<Testimonial> {
  return await apiFetch<Testimonial>(`/admin/testimonials/${id}`);
}
export async function createAdminTestimonial(data: Partial<Testimonial>): Promise<Testimonial> {
  return await apiFetch<Testimonial>("/admin/testimonials", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export async function updateAdminTestimonial(id: number | string, data: Partial<Testimonial>): Promise<Testimonial> {
  return await apiFetch<Testimonial>(`/admin/testimonials/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export async function deleteAdminTestimonial(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/testimonials/${id}`, {
    method: "DELETE",
  });
}

// FAQs Admin
export async function fetchAdminFaqs(): Promise<Faq[]> {
  return await apiFetch<Faq[]>("/admin/faqs");
}
export async function fetchAdminFaq(id: number | string): Promise<Faq> {
  return await apiFetch<Faq>(`/admin/faqs/${id}`);
}
export async function createAdminFaq(data: Partial<Faq>): Promise<Faq> {
  return await apiFetch<Faq>("/admin/faqs", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export async function updateAdminFaq(id: number | string, data: Partial<Faq>): Promise<Faq> {
  return await apiFetch<Faq>(`/admin/faqs/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export async function deleteAdminFaq(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/faqs/${id}`, {
    method: "DELETE",
  });
}

// Articles Admin
export async function fetchAdminArticles(): Promise<Article[]> {
  return await apiFetch<Article[]>("/admin/articles");
}
export async function fetchAdminArticle(id: number | string): Promise<Article> {
  return await apiFetch<Article>(`/admin/articles/${id}`);
}
export async function createAdminArticle(data: Partial<Article>): Promise<Article> {
  return await apiFetch<Article>("/admin/articles", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export async function updateAdminArticle(id: number | string, data: Partial<Article>): Promise<Article> {
  return await apiFetch<Article>(`/admin/articles/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export async function deleteAdminArticle(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/articles/${id}`, {
    method: "DELETE",
  });
}

// Branches Admin
export async function fetchAdminBranches(): Promise<Branch[]> {
  return await apiFetch<Branch[]>("/admin/branches");
}
export async function fetchAdminBranch(id: number | string): Promise<Branch> {
  return await apiFetch<Branch>(`/admin/branches/${id}`);
}
export async function createAdminBranch(data: Partial<Branch>): Promise<Branch> {
  return await apiFetch<Branch>("/admin/branches", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export async function updateAdminBranch(id: number | string, data: Partial<Branch>): Promise<Branch> {
  return await apiFetch<Branch>(`/admin/branches/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export async function deleteAdminBranch(id: number | string): Promise<void> {
  await apiFetch<void>(`/admin/branches/${id}`, {
    method: "DELETE",
  });
}

// Site Settings Admin
export async function fetchAdminSettings(): Promise<SiteSetting[]> {
  return await apiFetch<SiteSetting[]>("/admin/settings");
}
export async function updateAdminSettingsBulk(settings: Record<string, string>): Promise<void> {
  await apiFetch<void>("/admin/settings/bulk", {
    method: "POST",
    body: JSON.stringify({ settings }),
  });
}

// Dashboard Overview Admin
export async function fetchAdminDashboardStats(): Promise<DashboardStats> {
  return await apiFetch<DashboardStats>("/admin/dashboard/stats");
}

// Admin Auth Session Management
export async function adminLogout(): Promise<void> {
  try {
    await apiFetch<void>("/admin/logout", { method: "POST" });
  } catch (err) {
    console.warn("Logout API call warning:", err);
  } finally {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      localStorage.removeItem("admin_last_activity");
    }
  }
}

export interface ExtendSessionResponse {
  token: string;
  token_type: string;
  expires_in_minutes: number;
  expires_at: string;
  user: { name: string; email: string };
}

export async function adminExtendSession(): Promise<ExtendSessionResponse> {
  const result = await apiFetch<ExtendSessionResponse>("/admin/extend-session", {
    method: "POST",
  });
  if (typeof window !== "undefined" && result?.token) {
    localStorage.setItem("admin_token", result.token);
    localStorage.setItem("admin_last_activity", Date.now().toString());
  }
  return result;
}

// Media / Image Upload Helper (PNG, JPG, WEBP max 10MB)
export interface UploadResponse {
  url: string;
  relative_url: string;
  filename: string;
  size_bytes: number;
  mime_type: string;
}

export async function uploadAdminImage(file: File, folder: string = "general"): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("folder", folder);

  const url = `${getApiBaseUrl()}/admin/upload`;
  let authHeader: Record<string, string> = {};
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("admin_token");
    if (token) {
      authHeader["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...authHeader,
    },
    body: formData,
  });

  if (!res.ok) {
    const errorJson = await res.json().catch(() => ({}));
    throw new Error(errorJson.message || `Upload failed with status ${res.status}`);
  }

  const json = await res.json();
  return json.data as UploadResponse;
}
