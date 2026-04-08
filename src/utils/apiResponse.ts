import { Response } from "express";

type ApiResponsePayload<T> = {
  success: boolean;
  data?: T;
  message?: string;
};

export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  data: T,
  message?: string,
): void => {
  const payload: ApiResponsePayload<T> = { success: true, data };

  if (message) {
    payload.message = message;
  }

  res.status(statusCode).json(payload);
};

export const sendMessage = (
  res: Response,
  statusCode: number,
  message: string,
): void => {
  res.status(statusCode).json({ success: true, message });
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
): void => {
  res.status(statusCode).json({ success: false, message });
};
