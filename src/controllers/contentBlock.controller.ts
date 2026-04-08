import { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../config/db";
import { sendError, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  contentBlockCreateSchema,
  contentBlocksByModuleParamsSchema,
} from "../validators/contentBlock.validator";

export const contentBlockController = {
  createContentBlock: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = contentBlockCreateSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const moduleExists = await prisma.module.findUnique({
        where: { id: parsedBody.data.moduleId },
        select: { id: true },
      });

      if (!moduleExists) {
        sendError(res, 404, "Module not found.");
        return;
      }

      const newBlock = await prisma.contentBlock.create({
        data: {
          ...parsedBody.data,
          contentPayload: parsedBody.data
            .contentPayload as Prisma.InputJsonValue,
        },
      });

      sendSuccess(res, 201, newBlock, "Content block created successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2003")) {
        sendError(res, 404, "Module not found.");
        return;
      }

      console.error("Error in createContentBlock:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getContentBlocksByModule: async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const parsedParams = contentBlocksByModuleParamsSchema.safeParse(
        req.params,
      );

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const contentBlocks = await prisma.contentBlock.findMany({
        where: {
          moduleId: parsedParams.data.moduleId,
        },
        orderBy: {
          appearanceOrder: "asc",
        },
      });

      sendSuccess(res, 200, contentBlocks);
    } catch (error: unknown) {
      console.error("Error in getContentBlocksByModule:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
