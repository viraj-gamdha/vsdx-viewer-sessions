import { IUserDoc } from "@/models/user";

declare global {
  namespace Express {
    interface Request {
      user?: IUserDoc;
    }
  }
}
