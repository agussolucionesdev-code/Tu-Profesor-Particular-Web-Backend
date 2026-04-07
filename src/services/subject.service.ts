import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const subjectService = {
  // Crear una nueva materia
  create: async (name: string) => {
    return await prisma.subject.create({
      data: {
        name,
        // Usamos por defecto el verde de tu marca si no se especifica
        colorHex: "#589b71",
      },
    });
  },

  // Obtener todas las materias (para listarlas en el Dashboard)
  getAll: async () => {
    return await prisma.subject.findMany({
      include: {
        _count: {
          select: { modules: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },
};
