import { UserRole } from "@prisma/client";

export interface IUser {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  state?: string;
  zipCode?: string;
  role: UserRole;
}

export type TRole = "ADMIN" | "USER";

export interface ILoginUser {
  email: string;
  password: string;
}
