"use client";

import { IError } from "@/types";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

const handleQueryError = (error: Error | IError) => {
  // Logic: Lấy message từ BE -> Lấy message từ error JS -> Lỗi mặc định
  const message =
    (error as IError).response?.data?.message ||
    error.message ||
    "Đã có lỗi xảy ra";
  toast.error(message);
};

const QueryProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
const [queryClient] = useState(
  () =>
    new QueryClient({
      defaultOptions: {
        queries: {
          // Config mặc định cho queries (tùy chọn)
          // staleTime: 60 * 1000, // Data cũ sau 1 phút
          // refetchOnWindowFocus: false, // Tắt tự động fetch khi focus lại tab
        },
        mutations: {
          // Global Error Handler cho mutations
          // Lưu ý: Nếu useMutation ở component con có định nghĩa onError riêng,
          // hàm này sẽ BỊ GHI ĐÈ (không chạy).
          onError: (error) => handleQueryError(error),
        },
      },
    })
);
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default QueryProvider;
