import { Prisma } from "@prisma/client";

type PrismaKnownRequestErrorLike = {
  code?: unknown;
};

export const isPrismaKnownRequestError = (
  error: unknown,
  code: string,
): error is Prisma.PrismaClientKnownRequestError => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === code;
  }

  if (typeof error !== "object" || error === null) {
    return false;
  }

  return (error as PrismaKnownRequestErrorLike).code === code;
};
