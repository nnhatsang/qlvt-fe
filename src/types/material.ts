import { EMaterialStatus, EMaterialUnit } from '@/enum/material.enum';
import { DefaultParamsRequest } from './request';

export interface IMaterial {
  _id: string;
  name: string;
  description?: string;
  levelId: {
    name: string;
    _id: string;
  };
  groupId: {
    name: string;
    _id: string;
  };
  unit: EMaterialUnit;
  quantity: number;
  status: EMaterialStatus;
  location: string;
  createdAt: string;
  updatedAt: string;
}
export interface IMaterialRequest {
  _id?: string;
  name: string;
  description: string;
  levelId: string;
  groupId: string;
  unit: EMaterialUnit;
  quantity: number;
  status: EMaterialStatus;
  location: string;
}

export interface IMaterialParams extends DefaultParamsRequest {
  levelId?: string;
  groupId?: string;
}
