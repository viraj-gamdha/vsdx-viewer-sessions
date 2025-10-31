import type { JwtPayload } from "jsonwebtoken";

export interface IUser {
  name: string;
  email: string;
  password: string;
}

export interface AuthJWTPayload extends JwtPayload {
  userId: string;
}
