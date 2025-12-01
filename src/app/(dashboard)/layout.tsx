import AdminPanelLayout from "@/components/admin-panel/admin-panel-layout";
// Đảm bảo đường dẫn import đúng với file bạn đang có

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminPanelLayout>{children}</AdminPanelLayout>;
}
