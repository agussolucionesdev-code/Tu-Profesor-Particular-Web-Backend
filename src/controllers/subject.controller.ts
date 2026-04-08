import { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { subjectService } from "../services/subject.service";
import { sendError, sendMessage, sendSuccess } from "../utils/apiResponse";
import { sendValidationError } from "../utils/validation";
import {
  subjectCreateSchema,
  subjectIdSchema,
  subjectUpdateSchema,
} from "../validators/subject.validator";

export const subjectController = {
  createSubject: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedBody = subjectCreateSchema.safeParse(req.body);

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const newSubject = await subjectService.create(parsedBody.data.name);
      sendSuccess(res, 201, newSubject);
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        sendError(res, 409, "A subject with this name already exists.");
        return;
      }

      sendError(res, 500, "Internal server error during subject creation.");
    }
  },

  getSubjects: async (_req: Request, res: Response): Promise<void> => {
    try {
      const subjects = await subjectService.getAll();
      sendSuccess(res, 200, subjects);
    } catch (error: unknown) {
      sendError(res, 500, "Internal server error during subjects retrieval.");
    }
  },

  updateSubject: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = subjectIdSchema.safeParse(req.params);
      const parsedBody = subjectUpdateSchema.safeParse(req.body);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
      }

      const updatedSubject = await subjectService.update(
        parsedParams.data.id,
        parsedBody.data.name,
      );

      sendSuccess(res, 200, updatedSubject);
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        sendError(res, 404, "Subject not found.");
        return;
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        sendError(res, 409, "A subject with this name already exists.");
        return;
      }

      sendError(res, 500, "Error updating subject.");
    }
  },

  deleteSubject: async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedParams = subjectIdSchema.safeParse(req.params);

      if (!parsedParams.success) {
        sendValidationError(res, parsedParams.error);
        return;
      }

      await subjectService.delete(parsedParams.data.id);
      sendMessage(res, 200, "Subject deleted successfully.");
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        sendError(res, 404, "Subject not found or already deleted.");
        return;
      }

      sendError(res, 500, "Error deleting subject.");
    }
  },
};
