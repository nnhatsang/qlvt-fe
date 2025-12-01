import { axios } from "@/axios";
import { IMaterial, IMaterialParams } from "@/types/material";
import { DefaultResponseWithPagination } from "@/types/response";
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestListMaterial = (
  params: IMaterialParams
): Promise<AxiosResponse<DefaultResponseWithPagination<IMaterial>>> => {
  const config: AxiosRequestConfig = {
    method: "GET",
    url: "/group-material",
    params,
  };

  return axios(config);
};
export { requestListMaterial };
