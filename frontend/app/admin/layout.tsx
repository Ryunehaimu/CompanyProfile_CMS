import type { Metadata } from "next";
import AdminShell from "@/app/admin/components/AdminShell";

export const metadata: Metadata = {
  title: "Admin Dashboard | Klinik Amelia Medica Portal",
  description: "Administrative control portal for managing dynamic pages, medical services, catalog products, and clinical profiles.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
