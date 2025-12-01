import { axios } from "@/axios";
import { ILevel } from "@/types/level";
import { DefaultParamsRequest } from "@/types/request";
import { DefaultResponseWithPagination } from "@/types/response";
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestListLevel = (
  params: DefaultParamsRequest
): Promise<AxiosResponse<DefaultResponseWithPagination<ILevel>>> => {
  const config: AxiosRequestConfig = {
    method: "GET",
    url: "/level",
    params,
  };

  return axios(config);
};
export { requestListLevel };
