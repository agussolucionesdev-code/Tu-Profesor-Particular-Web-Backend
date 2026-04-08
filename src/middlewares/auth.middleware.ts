import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/environment";
import { sendError } from "../utils/apiResponse";

export type AdminTokenPayload = JwtPayload & {
  id: string;
  role: "ADMIN";
};

export interface AuthRequest extends Request {
  adminData?: AdminTokenPayload;
}

const isAdminTokenPayload = (payload: unknown): payload is AdminTokenPayload => {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "id" in payload &&
    typeof payload.id === "string" &&
    "role" in payload &&
    payload.role === "ADMIN"
  );
};

export const authMiddleware = {
  verifyAdmin: (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        sendError(res, 401, "Access denied. No token provided.");
        return;
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, env.JWT_SECRET);

      if (!isAdminTokenPayload(decoded)) {
        sendError(res, 401, "Invalid token payload.");
        return;
      }

      req.adminData = decoded;
      next();
    } catch (error: unknown) {
      sendError(res, 401, "Invalid or expired token.");
    }
  },
};
