import { z } from "zod";

export const publishStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

export const courseIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const courseCreateSchema = z.object({
  subjectId: z.string().uuid(),
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(220).optional(),
  summary: z.string().trim().max(320).optional(),
  description: z.string().trim().max(8000).optional(),
  status: publishStatusSchema.default("DRAFT"),
  level: z.string().trim().max(80).optional(),
  estimatedMinutes: z.coerce.number().int().positive().optional(),
  thumbnailAssetId: z.string().uuid().optional(),
});

export const courseUpdateSchema = courseCreateSchema
  .omit({ subjectId: true })
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one course field must be provided.",
  });
