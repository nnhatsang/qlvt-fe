import Axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";
import { baseApiURL } from "./utils/baseUrl";
import { getSession } from "next-auth/react";

export function isAxiosResponse<T = any>(args: any): args is AxiosResponse<T> {
  return args.data !== undefined;
}

export function isAxiosError<T = any>(args: any): args is AxiosError<T> {
  return !(args.status === 200 || args.status === 201);
}

const axios: AxiosInstance = Axios.create({
  baseURL: baseApiURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
axios.interceptors.request.use(
  async (config) => {
    // getSession hoạt động ở Client Side

      if (typeof window === 'undefined') {
        return config;
      }

    const session = await getSession();

    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
axios.interceptors.response.use(
  (response) => {
    // const { data } = response;
    // const { sessionKey } = useCryptoKey.getState();

    // if (data.encrypted) {
    //   const decryptedData = decrypt(data.encrypted, sessionKey);
    //   return { ...response, data: JSON.parse(decryptedData) };
    // }

    return response;
  },
  async (error) => {
    // if (error.response.status === 401) {
    //   const { logout } = useAuthStore.getState();
    //   logout(true, false);
    // }
    return Promise.reject(error);
  }
);

export { axios };