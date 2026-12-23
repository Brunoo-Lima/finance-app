import { IUser } from './IUser';

export interface ILoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface IRegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface ILoginResponse extends IUser {}

export interface IChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
