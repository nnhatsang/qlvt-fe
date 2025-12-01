import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminPanelLayout from "@/components/admin-panel/admin-panel-layout"; // Import Layout Dashboard

export default function NotFound() {
  return (
    // Bọc AdminPanelLayout vào đây để 404 toàn cục vẫn có Sidebar
    <AdminPanelLayout>
      <div className="flex h-[calc(100vh-200px)] flex-col items-center justify-center space-y-4 text-center">
        <h1 className="text-9xl font-extrabold tracking-tighter text-primary/20">
          404
        </h1>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            Trang không tồn tại
          </h2>
          <p className="text-muted-foreground">
            Đường dẫn bạn truy cập không đúng.
          </p>
        </div>
        <div className="pt-4">
          <Button asChild variant="default">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Về trang chủ
            </Link>
          </Button>
        </div>
      </div>
    </AdminPanelLayout>
  );
}
