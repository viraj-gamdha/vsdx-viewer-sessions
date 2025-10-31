import { User } from "@/models/user.js";
import { AuthJWTPayload, IUser } from "@/types/user";
import { parseError, ErrorHandler } from "@/utils/errorHandler.js";
import { emailRegex } from "@/utils/helpers";
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Constants (in minutes)
const ACCESS_TOKEN_EXPIRY = 15 * 60;
const REFRESH_TOKEN_EXPIRY = 7 * 24 * 60 * 60;

export const signupUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, confirmPassword } = req.body as IUser & {
      confirmPassword: string;
    };

    // Implement regex for email
    if (!emailRegex.test(email)) {
      throw new ErrorHandler(400, "Invalid email format");
    }

    if (!email) {
      throw new ErrorHandler(400, "Email is required");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ErrorHandler(400, "User already exists with this email");
    }

    if (!name) {
      throw new ErrorHandler(400, "Name is required");
    }

    if (!password || !confirmPassword) {
      throw new ErrorHandler(400, "Password is required");
    }

    if (password !== confirmPassword) {
      throw new ErrorHandler(400, "Passwords doesn't match");
    }

    if (confirmPassword.length < 8) {
      throw new ErrorHandler(400, "Password must be atleast 8 characters long");
    }

    await User.create({
      name,
      email,
      password,
    });

    return res.status(200).json({
      success: true,
      message: "Signup successful",
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body as IUser;

    if (!email) {
      throw new ErrorHandler(400, "Email is required");
    }

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      throw new ErrorHandler(400, "User doesn't exists with this email");
    }

    if (!password) {
      throw new ErrorHandler(400, "Password is required");
    }

    const isMatch = await existingUser.comparePassword(password);

    if (!isMatch) {
      throw new ErrorHandler(400, "Invalid password");
    }

    // Access token
    const accessToken = jwt.sign(
      {
        userId: existingUser._id,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: ACCESS_TOKEN_EXPIRY,
      }
    );

    // Refresh token
    const refreshToken = jwt.sign(
      {
        userId: existingUser._id,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: REFRESH_TOKEN_EXPIRY,
      }
    );

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: REFRESH_TOKEN_EXPIRY * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        email: existingUser.email,
        name: existingUser.name,
        accessToken,
      },
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};

export const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const refreshToken = req.cookies?.refresh_token;

    if (!refreshToken) {
      throw new ErrorHandler(403, "Forbidden! No refresh token provided");
    }

    let payload;

    try {
      payload = jwt.verify(
        refreshToken,
        process.env.JWT_SECRET as string
      ) as AuthJWTPayload;
    } catch (error) {
      throw new ErrorHandler(403, "Forbidden!");
    }

    if (!payload || (payload && !payload.userId)) {
      throw new ErrorHandler(403, "Forbidden!");
    }

    const user = await User.findById(payload.userId);

    if (!user) {
      throw new ErrorHandler(403, "Forbidden!");
    }

    // Access token
    const accessToken = jwt.sign(
      {
        userId: payload.userId,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: ACCESS_TOKEN_EXPIRY,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      data: {
        email: user.email,
        name: user.name,
        accessToken,
      },
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};

export const logoutUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.clearCookie("refresh_token", {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successfull",
    });
  } catch (error) {
    const errorData = parseError(error);
    return res.status(errorData.statusCode).json(errorData.error);
  }
};
