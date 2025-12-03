import { axios } from "@/axios";
import { ILevel } from "@/types/level";
import { DefaultParamsRequest } from "@/types/request";
import { IPaginationResponse } from "@/types/response";
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestListLevel = (params: DefaultParamsRequest): Promise<AxiosResponse<IPaginationResponse<ILevel>>> => {
  const config: AxiosRequestConfig = {
    method: 'GET',
    url: '/level',
    params,
  };

  return axios(config);
};
export { requestListLevel };
