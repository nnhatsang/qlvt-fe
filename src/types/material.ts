import { DefaultParamsRequest } from "./request";

export interface IMaterial {
  _id: string;
  name: string;
  description?: string;
  levelId: string;
  groupId: string;
  unit: string;
  quantity: number;
  status:string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface IMaterialParams extends DefaultParamsRequest {
  levelId?: string;
  groupId?: string;
}