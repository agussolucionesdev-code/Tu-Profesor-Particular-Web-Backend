import { Response } from "express";
import { ZodError } from "zod";
import { sendError } from "./apiResponse";

export const getValidationMessage = (error: ZodError): string => {
  return error.issues
    .map((issue) => `${issue.path.join(".") || "payload"}: ${issue.message}`)
    .join("; ");
};

export const sendValidationError = (
  res: Response,
  error: ZodError,
): void => {
  sendError(res, 400, getValidationMessage(error));
};
