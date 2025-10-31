import { User } from "@/models/user";
import { AuthJWTPayload } from "@/types/user";
import { ErrorHandler, parseError } from "@/utils/errorHandler";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const verifyAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    // header has Bearer token
    if (typeof authHeader === "string" && authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];

      jwt.verify(
        token,
        process.env.JWT_SECRET as string,
        async (err, decoded) => {
          if (err) throw new ErrorHandler(401, "Unauthorized!");

          const { userId } = decoded as AuthJWTPayload;

          // verify if user exists
          const user = await User.findById(userId);

          if (!user) {
            throw new ErrorHandler(404, "User not found!");
          }

          req.user = user;
          next();
        }
      );
    } else {
      throw new ErrorHandler(401, "Unauthorized. Bearer token required.");
    }
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};
