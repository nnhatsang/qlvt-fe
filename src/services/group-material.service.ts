import { axios } from "@/axios";
import { IGroupMaterial, IGroupMaterialParams } from "@/types/group-material";
import { DefaultParamsRequest } from "@/types/request";
import { IPaginationResponse } from '@/types/response';
import { AxiosRequestConfig, AxiosResponse } from "axios";

const requestListGroupMaterial = (
  params: IGroupMaterialParams
): Promise<AxiosResponse<IPaginationResponse<IGroupMaterial>>> => {
  const config: AxiosRequestConfig = {
    method: 'GET',
    url: '/group-material',
    params,
  };

  return axios(config);
};
export { requestListGroupMaterial };
