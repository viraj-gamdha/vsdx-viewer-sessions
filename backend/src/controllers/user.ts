import { Request, Response, NextFunction } from "express";
import { IUser } from "@/types/user";
import { User } from "@/models/user.js";
import { ErrorHandler, parseError } from "@/utils/errorHandler.js";
import { emailRegex } from "@/utils/helpers.js";

export const updateUserDetail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user;
    const { name, email, password } = req.body as Partial<IUser>;

    if (!user) {
      throw new ErrorHandler(404, "No user found");
    }

    if (name) {
      user.name = name;
    }

    if (email) {
      if (!emailRegex.test(email)) {
        throw new ErrorHandler(400, "Invalid email format");
      }
      user.email = email;
    }

    if (password) {
      if (password.length < 8) {
        throw new ErrorHandler(400, "Password must be at least 8 characters");
      }
      user.password = password;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        name: user.name,
        email: user.email
      },
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.id;

    // await Vsdx.deleteMany({ user: userId });
    await User.findByIdAndDelete(userId);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};
