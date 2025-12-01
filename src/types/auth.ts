import { IUser } from "./user";

export interface IAuth extends IUser {
  accessToken?: string;
}
export interface IAuthRequest {
  email: string;
  password: string;
}