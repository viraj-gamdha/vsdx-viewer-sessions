import mongoose from "mongoose";

// Correction for default import
export class ErrorHandler extends Error {
  constructor(public statusCode: number, public message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface ParsedError {
  statusCode: number;
  error: {
    success: false;
    message: string;
  };
}

export function parseError(error: unknown): ParsedError {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof ErrorHandler) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError ||
    (error instanceof Error &&
      "code" in error &&
      typeof error.code === "number")
  ) {
    statusCode = 400;
    message = "DB error";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return {
    statusCode,
    error: {
      success: false,
      message,
    },
  };
}
