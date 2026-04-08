import { ErrorRequestHandler } from "express";
import { sendError } from "../utils/apiResponse";

type RequestParsingError = SyntaxError & {
  status?: number;
  statusCode?: number;
  type?: string;
  body?: unknown;
};

const isMalformedJsonError = (
  error: unknown,
): error is RequestParsingError => {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const parsingError = error as RequestParsingError;

  return (
    parsingError.type === "entity.parse.failed" ||
    parsingError.status === 400 ||
    parsingError.statusCode === 400
  );
};

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  next,
) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (isMalformedJsonError(error)) {
    sendError(res, 400, "Malformed JSON request body.");
    return;
  }

  console.error("Unhandled request error:", error);
  sendError(res, 500, "Internal server error.");
};
