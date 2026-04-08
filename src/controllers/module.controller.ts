import { Request, Response } from "express";
import { prisma } from "../config/db";
import { sendError, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  moduleBySubjectParamsSchema,
  moduleCreateSchema,
} from "../validators/module.validator";

export const moduleController = {
  createModule: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = moduleCreateSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const subjectExists = await prisma.subject.findUnique({
        where: { id: parsedBody.data.subjectId },
        select: { id: true },
      });

      if (!subjectExists) {
        sendError(res, 404, "Subject not found.");
        return;
      }

      const newModule = await prisma.module.create({
        data: parsedBody.data,
      });

      sendSuccess(res, 201, newModule, "Module created successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2003")) {
        sendError(res, 404, "Subject not found.");
        return;
      }

      console.error("Error in createModule:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getModulesBySubject: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = moduleBySubjectParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const modules = await prisma.module.findMany({
        where: {
          subjectId: parsedParams.data.subjectId,
          isActive: true,
        },
        orderBy: {
          orderIndex: "asc",
        },
        include: {
          contentBlocks: {
            orderBy: {
              appearanceOrder: "asc",
            },
          },
        },
      });

      sendSuccess(res, 200, modules);
    } catch (error: unknown) {
      console.error("Error in getModulesBySubject:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
