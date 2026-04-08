import { z } from "zod";
import { publishStatusSchema } from "./course.validator";

export const lessonIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const lessonsByModuleParamsSchema = z.object({
  moduleId: z.string().uuid(),
});

export const lessonCreateSchema = z.object({
  moduleId: z.string().uuid(),
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(220).optional(),
  summary: z.string().trim().max(600).optional(),
  orderIndex: z.coerce.number().int().min(0).default(0),
  status: publishStatusSchema.default("DRAFT"),
  estimatedMinutes: z.coerce.number().int().positive().optional(),
});

export const lessonUpdateSchema = lessonCreateSchema
  .omit({ moduleId: true })
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one lesson field must be provided.",
  });
