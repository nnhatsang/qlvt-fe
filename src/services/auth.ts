import { axios } from "@/axios";
import { IAuth, IAuthRequest } from "@/types/auth";
import { DefaultResponse } from "@/types/response";
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestLogin = (
  data: IAuthRequest
): Promise<AxiosResponse<DefaultResponse<IAuth>>> => {
  const config: AxiosRequestConfig = {
    method: "POST",
    url: "/user/login",
    data,
  };

  return axios(config);
};
