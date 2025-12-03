import { DefaultParamsRequest } from './request';

export interface IGroupMaterial {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}
export interface IGroupMaterialParams extends DefaultParamsRequest {}
