import { Prisma, PublishStatus } from "@prisma/client";
import { prisma } from "../config/db";
import { createSlug } from "../utils/slug";

type CourseCreateInput = {
  subjectId: string;
  title: string;
  slug?: string;
  summary?: string;
  description?: string;
  status?: PublishStatus;
  level?: string;
  estimatedMinutes?: number;
  thumbnailAssetId?: string;
};

type CourseUpdateInput = Omit<Partial<CourseCreateInput>, "subjectId">;

const courseInclude = {
  subject: true,
  thumbnailAsset: true,
  _count: {
    select: {
      modules: true,
      enrollments: true,
    },
  },
} satisfies Prisma.CourseInclude;

const createUniqueCourseSlug = async (
  title: string,
  preferredSlug?: string,
  excludeCourseId?: string,
): Promise<string> => {
  const baseSlug = createSlug(preferredSlug || title);
  let candidateSlug = baseSlug;
  let suffix = 2;

  while (true) {
    const existingCourse = await prisma.course.findUnique({
      where: { slug: candidateSlug },
      select: { id: true },
    });

    if (!existingCourse || existingCourse.id === excludeCourseId) {
      return candidateSlug;
    }

    candidateSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
};

export const courseService = {
  create: async (input: CourseCreateInput) => {
    const slug = await createUniqueCourseSlug(input.title, input.slug);

    return await prisma.course.create({
      data: {
        ...input,
        slug,
      },
      include: courseInclude,
    });
  },

  getAll: async () => {
    return await prisma.course.findMany({
      include: courseInclude,
      orderBy: {
        createdAt: "desc",
      },
    });
  },

  getPublished: async () => {
    return await prisma.course.findMany({
      where: {
        status: "PUBLISHED",
      },
      include: courseInclude,
      orderBy: {
        updatedAt: "desc",
      },
    });
  },

  getById: async (id: string) => {
    return await prisma.course.findUniqueOrThrow({
      where: { id },
      include: {
        ...courseInclude,
        modules: {
          orderBy: { orderIndex: "asc" },
          include: {
            lessons: {
              orderBy: { orderIndex: "asc" },
            },
          },
        },
      },
    });
  },

  update: async (id: string, input: CourseUpdateInput) => {
    const slug =
      input.title || input.slug
        ? await createUniqueCourseSlug(
            input.title || input.slug || "",
            input.slug,
            id,
          )
        : undefined;

    return await prisma.course.update({
      where: { id },
      data: {
        ...input,
        ...(slug ? { slug } : {}),
      },
      include: courseInclude,
    });
  },

  archive: async (id: string) => {
    return await prisma.course.update({
      where: { id },
      data: {
        status: "ARCHIVED",
      },
      include: courseInclude,
    });
  },
};
