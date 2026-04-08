import { z } from "zod";

export const moduleCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  subjectId: z.string().uuid(),
  courseId: z.string().uuid().optional(),
  orderIndex: z.coerce.number().int().min(0).default(0),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});

export const moduleBySubjectParamsSchema = z.object({
  subjectId: z.string().uuid(),
});

export const moduleByCourseParamsSchema = z.object({
  courseId: z.string().uuid(),
});
