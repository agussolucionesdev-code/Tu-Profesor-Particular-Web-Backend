import { Request, Response } from "express";
import prisma from "../config/db";

export const moduleController = {
  // ============================================================================
  // ACCIÓN: crearModulo
  // ============================================================================
  createModule: async (req: Request, res: Response): Promise<void> => {
    try {
      const { title, subjectId, orderIndex } = req.body;

      // Ejecutar inserción en base de datos
      const newModule = await prisma.module.create({
        data: {
          title,
          subjectId,
          orderIndex: orderIndex || 0,
        },
      });

      res.status(201).json({
        success: true,
        message: "Module created successfully",
        data: newModule,
      });
    } catch (error) {
      console.error("Error in createModule:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },

  // ============================================================================
  // ACCIÓN: obtenerModulosPorMateria
  // ============================================================================
  getModulesBySubject: async (req: Request, res: Response): Promise<void> => {
    try {
      const { subjectId } = req.params;

      // Extraer registros ordenados jerárquicamente
      const modules = await prisma.module.findMany({
        where: {
          subjectId: String(subjectId),
          isActive: true,
        },
        orderBy: {
          orderIndex: "asc",
        },
        include: {
          contentBlocks: {
            orderBy: {
              appearanceOrder: "asc",
            },
          },
        },
      });

      res.status(200).json({
        success: true,
        data: modules,
      });
    } catch (error) {
      console.error("Error in getModulesBySubject:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },
};
