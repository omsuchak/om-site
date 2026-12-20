import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = {
  title: "Admin — Om Suchak",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
