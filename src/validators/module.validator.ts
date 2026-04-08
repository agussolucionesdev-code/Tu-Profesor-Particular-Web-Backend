import { z } from "zod";

export const moduleCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  subjectId: z.string().uuid(),
  orderIndex: z.coerce.number().int().min(0).default(0),
});

export const moduleBySubjectParamsSchema = z.object({
  subjectId: z.string().uuid(),
});
