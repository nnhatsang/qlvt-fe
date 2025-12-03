import { axios } from '@/axios';
import { IMaterial, IMaterialParams, IMaterialRequest } from '@/types/material';
import { IPaginationResponse } from '@/types/response';
import { AxiosRequestConfig, AxiosResponse } from 'axios';

const requestListMaterial = (params: IMaterialParams): Promise<AxiosResponse<IPaginationResponse<IMaterial>>> => {
  const config: AxiosRequestConfig = {
    method: 'GET',
    url: '/material',
    params,
  };

  return axios(config);
};

const createMaterial = (data: IMaterialRequest): Promise<AxiosResponse<IMaterial>> => {
  const config: AxiosRequestConfig = {
    method: 'POST',
    url: '/material',
    data,
  };

  return axios(config);
};

const deleteMaterial = (id: string): Promise<AxiosResponse<void>> => {
  const config: AxiosRequestConfig = {
    method: 'DELETE',
    url: `/material/${id}`,
  };

  return axios(config);
};

const updateMaterial = (id: string, data: IMaterialRequest): Promise<AxiosResponse<IMaterial>> => {
  const config: AxiosRequestConfig = {
    method: 'PATCH',
    url: `/material/${id}`,
    data,
  };

  return axios(config);
};
export { requestListMaterial, createMaterial, deleteMaterial, updateMaterial };
