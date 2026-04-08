import { Request, Response } from "express";
import { prisma } from "../config/db";
import { sendError, sendSuccess } from "../utils/apiResponse";
import { isPrismaKnownRequestError } from "../utils/prismaError";
import { sendValidationError } from "../utils/validation";
import {
  moduleByCourseParamsSchema,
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

      if (parsedBody.data.courseId) {
        const courseExists = await prisma.course.findFirst({
          where: {
            id: parsedBody.data.courseId,
            subjectId: parsedBody.data.subjectId,
          },
          select: { id: true },
        });

        if (!courseExists) {
          sendError(res, 404, "Course not found for the selected subject.");
          return;
        }
      }

      const newModule = await prisma.module.create({
        data: {
          ...parsedBody.data,
          courseId: parsedBody.data.courseId ?? null,
        },
        include: {
          subject: true,
          course: true,
          _count: {
            select: {
              lessons: true,
              contentBlocks: true,
            },
          },
        },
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
          course: true,
          _count: {
            select: {
              lessons: true,
              contentBlocks: true,
            },
          },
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

  getModulesByCourse: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = moduleByCourseParamsSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      const modules = await prisma.module.findMany({
        where: {
          courseId: parsedParams.data.courseId,
          isActive: true,
        },
        orderBy: {
          orderIndex: "asc",
        },
        include: {
          subject: true,
          course: true,
          lessons: {
            orderBy: {
              orderIndex: "asc",
            },
          },
          _count: {
            select: {
              lessons: true,
              contentBlocks: true,
            },
          },
        },
      });

      sendSuccess(res, 200, modules);
    } catch (error: unknown) {
      console.error("Error in getModulesByCourse:", error);
      sendError(res, 500, "Internal server error.");
    }
  },
};
