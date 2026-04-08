import { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../config/db";
import { sendError, sendMessage, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  contentBlockIdParamsSchema,
  contentBlockCreateSchema,
  contentBlockReorderSchema,
  contentBlockUpdateSchema,
  contentBlocksByLessonParamsSchema,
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

      if (parsedBody.data.lessonId) {
        const lessonExists = await prisma.lesson.findFirst({
          where: {
            id: parsedBody.data.lessonId,
            moduleId: parsedBody.data.moduleId,
          },
          select: { id: true },
        });

        if (!lessonExists) {
          sendError(res, 404, "Lesson not found for the selected module.");
          return;
        }
      }

      const newBlock = await prisma.contentBlock.create({
        data: {
          ...parsedBody.data,
          lessonId: parsedBody.data.lessonId ?? null,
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

  updateContentBlock: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = contentBlockIdParamsSchema.safeParse(req.params);
      const parsedBody = contentBlockUpdateSchema.safeParse(req.body);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const updateData: Prisma.ContentBlockUpdateInput = {
        ...parsedBody.data,
        contentPayload: parsedBody.data.contentPayload
          ? (parsedBody.data.contentPayload as Prisma.InputJsonValue)
          : undefined,
      };

      const contentBlock = await prisma.contentBlock.update({
        where: { id: parsedParams.data.id },
        data: updateData,
      });

      sendSuccess(res, 200, contentBlock, "Content block updated successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Content block not found.");
        return;
      }

      console.error("Error in updateContentBlock:", error);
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

  getContentBlocksByLesson: async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const parsedParams = contentBlocksByLessonParamsSchema.safeParse(
        req.params,
      );

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const contentBlocks = await prisma.contentBlock.findMany({
        where: {
          lessonId: parsedParams.data.lessonId,
        },
        orderBy: {
          appearanceOrder: "asc",
        },
      });

      sendSuccess(res, 200, contentBlocks);
    } catch (error: unknown) {
      console.error("Error in getContentBlocksByLesson:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  reorderLessonContentBlocks: async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const parsedParams = contentBlocksByLessonParamsSchema.safeParse(
        req.params,
      );
      const parsedBody = contentBlockReorderSchema.safeParse(req.body);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const blockIds = parsedBody.data.items.map((item) => item.id);
      const existingBlocks = await prisma.contentBlock.findMany({
        where: {
          id: { in: blockIds },
          lessonId: parsedParams.data.lessonId,
        },
        select: { id: true },
      });

      if (existingBlocks.length !== blockIds.length) {
        sendError(res, 404, "One or more content blocks were not found.");
        return;
      }

      await prisma.$transaction(
        parsedBody.data.items.map((item) =>
          prisma.contentBlock.update({
            where: { id: item.id },
            data: { appearanceOrder: item.appearanceOrder },
          }),
        ),
      );

      const contentBlocks = await prisma.contentBlock.findMany({
        where: {
          lessonId: parsedParams.data.lessonId,
        },
        orderBy: {
          appearanceOrder: "asc",
        },
      });

      sendSuccess(res, 200, contentBlocks, "Content blocks reordered.");
    } catch (error: unknown) {
      console.error("Error in reorderLessonContentBlocks:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  deleteContentBlock: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = contentBlockIdParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      await prisma.contentBlock.delete({
        where: { id: parsedParams.data.id },
      });

      sendMessage(res, 200, "Content block deleted successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Content block not found.");
        return;
      }

      console.error("Error in deleteContentBlock:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
