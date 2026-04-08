import { Prisma, PublishStatus } from "@prisma/client";
import { prisma } from "../config/db";
import { createSlug } from "../utils/slug";

type LessonCreateInput = {
  moduleId: string;
  title: string;
  slug?: string;
  summary?: string;
  orderIndex?: number;
  status?: PublishStatus;
  estimatedMinutes?: number;
};

type LessonUpdateInput = Omit<Partial<LessonCreateInput>, "moduleId">;

const lessonInclude = {
  module: {
    include: {
      course: true,
      subject: true,
    },
  },
  _count: {
    select: {
      contentBlocks: true,
      assessments: true,
      progressRecords: true,
    },
  },
} satisfies Prisma.LessonInclude;

const createUniqueLessonSlug = async (
  moduleId: string,
  title: string,
  preferredSlug?: string,
  excludeLessonId?: string,
): Promise<string> => {
  const baseSlug = createSlug(preferredSlug || title);
  let candidateSlug = baseSlug;
  let suffix = 2;

  while (true) {
    const existingLesson = await prisma.lesson.findUnique({
      where: { moduleId_slug: { moduleId, slug: candidateSlug } },
      select: { id: true },
    });

    if (!existingLesson || existingLesson.id === excludeLessonId) {
      return candidateSlug;
    }

    candidateSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
};

export const lessonService = {
  create: async (input: LessonCreateInput) => {
    const slug = await createUniqueLessonSlug(
      input.moduleId,
      input.title,
      input.slug,
    );

    return await prisma.lesson.create({
      data: {
        ...input,
        slug,
      },
      include: lessonInclude,
    });
  },

  getByModule: async (moduleId: string) => {
    return await prisma.lesson.findMany({
      where: { moduleId },
      include: lessonInclude,
      orderBy: {
        orderIndex: "asc",
      },
    });
  },

  getById: async (id: string) => {
    return await prisma.lesson.findUniqueOrThrow({
      where: { id },
      include: {
        ...lessonInclude,
        contentBlocks: {
          orderBy: { appearanceOrder: "asc" },
        },
        assessments: {
          orderBy: { orderIndex: "asc" },
        },
      },
    });
  },

  update: async (id: string, input: LessonUpdateInput) => {
    const currentLesson =
      input.title || input.slug
        ? await prisma.lesson.findUniqueOrThrow({
            where: { id },
            select: { moduleId: true, title: true },
          })
        : null;

    const slug = currentLesson
      ? await createUniqueLessonSlug(
          currentLesson.moduleId,
          input.title || currentLesson.title,
          input.slug,
          id,
        )
      : undefined;

    return await prisma.lesson.update({
      where: { id },
      data: {
        ...input,
        ...(slug ? { slug } : {}),
      },
      include: lessonInclude,
    });
  },

  archive: async (id: string) => {
    return await prisma.lesson.update({
      where: { id },
      data: {
        status: "ARCHIVED",
      },
      include: lessonInclude,
    });
  },
};
