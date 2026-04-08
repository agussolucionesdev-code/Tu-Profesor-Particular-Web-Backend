import { Subject } from "@prisma/client";
import { prisma } from "../config/db";
export const subjectService = {
  /**
   * ACTION: Persist a new subject in the database
   * @param name Subject identifier
   * @returns Created Subject entity
   */
  create: async (name: string): Promise<Subject> => {
    return await prisma.subject.create({
      data: {
        name,
        colorHex: "#589b71", // DEFAULT: Corporate brand primary color
      },
    });
  },

  /**
   * ACTION: Fetch all subjects including their module counts
   * @returns Array of Subject entities
   */
  getAll: async () => {
    return await prisma.subject.findMany({
      include: {
        _count: {
          select: { modules: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  },
  /**
   * ACTION: Update an existing subject
   */
  update: async (id: string, name: string) => {
    return await prisma.subject.update({
      where: { id },
      data: { name },
    });
  },

  /**
   * ACTION: Delete a subject permanently (Cascades to Modules and ContentBlocks)
   */
  delete: async (id: string) => {
    return await prisma.subject.delete({
      where: { id },
    });
  },
};
