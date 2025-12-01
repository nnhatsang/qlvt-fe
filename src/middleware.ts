import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;

  // 1. Các trang công khai (không cần login vẫn xem được)
  const isPublicRoute = ["/login", "/signup", "/forgot-password"].includes(
    nextUrl.pathname
  );

  // 2. Các trang liên quan đến Auth (API của NextAuth) - LUÔN PHẢI MỞ
  const isAuthRoute = nextUrl.pathname.startsWith("/api/auth");

  // 3. Các trang static file (ảnh, css...) - LUÔN PHẢI MỞ
  // (Đã xử lý ở config matcher bên dưới, nhưng check thêm cho chắc)

  // LOGIC ĐIỀU HƯỚNG:

  // A. Nếu là Auth API -> Cho qua luôn
  if (isAuthRoute) {
    return NextResponse.next();
  }

  // B. Nếu đã Login mà cố vào trang Login/Signup -> Đá về trang chủ
  if (isLoggedIn && isPublicRoute) {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  // C. Nếu chưa Login mà cố vào trang Private (không phải public) -> Đá về Login
  // Lưu ý: Logic này bảo vệ TOÀN BỘ trang trừ những trang public khai báo ở trên
  if (!isLoggedIn && !isPublicRoute) {
    // Tạo URL redirect để sau khi login xong nó quay lại đúng trang đang định vào
    // const callbackUrl = nextUrl.pathname;
    // if (nextUrl.search) {
    //   callbackUrl += nextUrl.search;
    // }
    // const encodedCallbackUrl = encodeURIComponent(callbackUrl);

    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  return NextResponse.next();
});

// Config để middleware chạy trên các route nào
export const config = {
  matcher: [
    // Bỏ qua các file static (image, css, js...) và favicon
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
