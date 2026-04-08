import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../config/db";
import { env } from "../config/environment";
import { sendError, sendSuccess } from "../utils/apiResponse";
import { sendValidationError } from "../utils/validation";
import { adminCredentialsSchema } from "../validators/auth.validator";

export const authController = {
  registerAdmin: async (req: Request, res: Response): Promise<void> => {
    try {
      if (env.NODE_ENV === "production") {
        sendError(res, 403, "Admin registration is disabled in production.");
        return;
      }

      const parsedBody = adminCredentialsSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const adminCount = await prisma.adminUser.count();

      if (adminCount > 0) {
        sendError(res, 409, "An admin account already exists.");
        return;
      }

      const hashedPassword = await bcrypt.hash(parsedBody.data.password, 12);

      const newAdmin = await prisma.adminUser.create({
        data: {
          email: parsedBody.data.email,
          password: hashedPassword,
        },
        select: {
          id: true,
          email: true,
          createdAt: true,
        },
      });

      sendSuccess(res, 201, newAdmin, "Admin created successfully.");
    } catch (error: unknown) {
      console.error("Error in registerAdmin:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  loginAdmin: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = adminCredentialsSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const admin = await prisma.adminUser.findUnique({
        where: { email: parsedBody.data.email },
      });

      if (!admin) {
        sendError(res, 401, "Invalid credentials.");
        return;
      }

      const isPasswordValid = await bcrypt.compare(
        parsedBody.data.password,
        admin.password,
      );

      if (!isPasswordValid) {
        sendError(res, 401, "Invalid credentials.");
        return;
      }

      const token = jwt.sign({ id: admin.id, role: "ADMIN" }, env.JWT_SECRET, {
        expiresIn: "24h",
      });

      sendSuccess(res, 200, { token }, "Login successful.");
    } catch (error: unknown) {
      console.error("Error in loginAdmin:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
