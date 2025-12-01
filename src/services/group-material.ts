import { axios } from "@/axios";
import { IGroupMaterial } from "@/types/group-material";
import { DefaultParamsRequest } from "@/types/request";
import { DefaultResponseWithPagination } from "@/types/response";
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestListGroupMaterial = (
  params: DefaultParamsRequest
): Promise<AxiosResponse<DefaultResponseWithPagination<IGroupMaterial>>> => {
  const config: AxiosRequestConfig = {
    method: "GET",
    url: "/group-material",
    params,
  };

  return axios(config);
};
export { requestListGroupMaterial };
