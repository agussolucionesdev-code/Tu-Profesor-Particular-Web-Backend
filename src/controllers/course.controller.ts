import { Request, Response } from "express";
import { courseService } from "../services/course.service";
import { sendError, sendMessage, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  courseCreateSchema,
  courseIdParamsSchema,
  courseUpdateSchema,
} from "../validators/course.validator";

export const courseController = {
  createCourse: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = courseCreateSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const course = await courseService.create(parsedBody.data);
      sendSuccess(res, 201, course, "Course created successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2003")) {
        sendError(res, 404, "Related subject or media asset was not found.");
        return;
      }

      if (isPrismaKnownRequestError(error, "P2002")) {
        sendError(res, 409, "A course with this slug already exists.");
        return;
      }

      console.error("Error in createCourse:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getCourses: async (_req: Request, res: Response): Promise<void> => {
    try {
      const courses = await courseService.getAll();
      sendSuccess(res, 200, courses);
    } catch (error: unknown) {
      console.error("Error in getCourses:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getPublishedCourses: async (_req: Request, res: Response): Promise<void> => {
    try {
      const courses = await courseService.getPublished();
      sendSuccess(res, 200, courses);
    } catch (error: unknown) {
      console.error("Error in getPublishedCourses:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  getCourseById: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = courseIdParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const course = await courseService.getById(parsedParams.data.id);
      sendSuccess(res, 200, course);
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Course not found.");
        return;
      }

      console.error("Error in getCourseById:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  updateCourse: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = courseIdParamsSchema.safeParse(req.params);
      const parsedBody = courseUpdateSchema.safeParse(req.body);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const course = await courseService.update(
        parsedParams.data.id,
        parsedBody.data,
      );

      sendSuccess(res, 200, course, "Course updated successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Course not found.");
        return;
      }

      if (isPrismaKnownRequestError(error, "P2003")) {
        sendError(res, 404, "Related media asset was not found.");
        return;
      }

      console.error("Error in updateCourse:", error);
      sendError(res, 500, "Internal server error.");
    }
  },

  archiveCourse: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = courseIdParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      await courseService.archive(parsedParams.data.id);
      sendMessage(res, 200, "Course archived successfully.");
    } catch (error: unknown) {
      if (isPrismaKnownRequestError(error, "P2025")) {
        sendError(res, 404, "Course not found.");
        return;
      }

      console.error("Error in archiveCourse:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
