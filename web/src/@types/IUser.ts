export interface IUser {
  id: string;
  name: string;
  email: string;
}

export interface IUpdateUserRequest {
  name?: string;
  email?: string;
}
