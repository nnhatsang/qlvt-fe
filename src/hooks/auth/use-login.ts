import { LoginValues } from "@/schema/auth";
import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // Hoặc library toast bạn dùng (vd: react-hot-toast)

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (values: LoginValues) => {
      // Gọi hàm signIn của NextAuth
      // redirect: false để chúng ta tự xử lý chuyển trang và toast ở client
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        throw new Error(result.error);
      }

      return result;
    },
    onSuccess: () => {
      toast.success("Login successfully!");
      router.push("/"); // Chuyển hướng sau khi login thành công
      router.refresh(); // Refresh để cập nhật session state
    },
    // onError: (error) => {
    //   // Xử lý hiển thị lỗi
    //   if (error.message === "CredentialsSignin") {
    //     toast.error("Invalid email or password");
    //   } else {
    //     toast.error("Something went wrong. Please try again.");
    //   }
    // },
  });
};
