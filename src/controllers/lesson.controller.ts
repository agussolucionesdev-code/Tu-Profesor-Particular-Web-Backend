import { Request, Response } from "express";
import { lessonService } from "../services/lesson.service";
import { sendError, sendMessage, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  lessonCreateSchema,
  lessonIdParamsSchema,
  lessonsByModuleParamsSchema,
  lessonUpdateSchema,
} from "../validators/lesson.validator";

export const lessonController = {
  createLesson: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = lessonCreateSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const lesson = await lessonService.create(parsedBody.data);
      sendSuccess(res, 201, lesson, "Lesson created successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2003")) {
        sendError(res, 404, "Module not found.");
        return;
      }

      console.error("Error in createLesson:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getLessonsByModule: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = lessonsByModuleParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const lessons = await lessonService.getByModule(parsedParams.data.moduleId);
      sendSuccess(res, 200, lessons);
    } catch (error: unknown) {
      console.error("Error in getLessonsByModule:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getLessonById: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = lessonIdParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const lesson = await lessonService.getById(parsedParams.data.id);
      sendSuccess(res, 200, lesson);
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Lesson not found.");
        return;
      }

      console.error("Error in getLessonById:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  updateLesson: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = lessonIdParamsSchema.safeParse(req.params);
      const parsedBody = lessonUpdateSchema.safeParse(req.body);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const lesson = await lessonService.update(
        parsedParams.data.id,
        parsedBody.data,
      );

      sendSuccess(res, 200, lesson, "Lesson updated successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Lesson not found.");
        return;
      }

      console.error("Error in updateLesson:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  archiveLesson: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = lessonIdParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      await lessonService.archive(parsedParams.data.id);
      sendMessage(res, 200, "Lesson archived successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Lesson not found.");
        return;
      }

      console.error("Error in archiveLesson:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
