import { z } from "zod";

export const contentBlockTypeSchema = z.enum([
  "TEXT",
  "FORMULA",
  "IMAGE",
  "VIDEO",
  "CALLOUT",
  "QUIZ",
  "GRAPHIC_2D",
  "GRAPHIC_3D",
]);

export const contentBlockCreateSchema = z.object({
  moduleId: z.string().uuid(),
  lessonId: z.string().uuid().optional(),
  type: contentBlockTypeSchema,
  contentPayload: z.record(z.string(), z.unknown()),
  appearanceOrder: z.coerce.number().int().min(0),
  animationType: z.string().trim().min(1).max(80).default("fade-in"),
  isHighlight: z.boolean().default(false),
});

export const contentBlockUpdateSchema = contentBlockCreateSchema
  .omit({ moduleId: true, lessonId: true })
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one content block field must be provided.",
  });

export const contentBlockIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const contentBlocksByModuleParamsSchema = z.object({
  moduleId: z.string().uuid(),
});

export const contentBlocksByLessonParamsSchema = z.object({
  lessonId: z.string().uuid(),
});

export const contentBlockReorderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().uuid(),
        appearanceOrder: z.coerce.number().int().min(0),
      }),
    )
    .min(1),
});
