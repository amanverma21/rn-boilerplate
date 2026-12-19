import { type IAuthTokens, type IAuthUser } from '@/stores/authStore';

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  user: IAuthUser;
  tokens: IAuthTokens;
}

export interface ILoginFormErrors {
  email?: string;
  password?: string;
}
