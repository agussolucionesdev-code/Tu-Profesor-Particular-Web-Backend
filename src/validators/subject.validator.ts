import { z } from "zod";

export const subjectIdSchema = z.object({
  id: z.string().uuid(),
});

export const subjectCreateSchema = z.object({
  name: z.string().trim().min(2).max(120),
});

export const subjectUpdateSchema = z.object({
  name: z.string().trim().min(2).max(120),
});
