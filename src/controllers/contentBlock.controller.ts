import { Request, Response } from "express";
import prisma from "../config/db";

export const contentBlockController = {
  // ============================================================================
  // ACCIÓN: crearBloqueContenido
  // ============================================================================
  createContentBlock: async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        moduleId,
        type,
        contentPayload,
        appearanceOrder,
        animationType,
        isHighlight,
      } = req.body;

      // Ejecutar inserción en base de datos asegurando tipos correctos
      const newBlock = await prisma.contentBlock.create({
        data: {
          moduleId: String(moduleId),
          type: String(type),
          contentPayload, // JSON dinámico (texto, fórmulas, coordenadas)
          appearanceOrder: Number(appearanceOrder),
          animationType: animationType ? String(animationType) : "fade-in",
          isHighlight: Boolean(isHighlight),
        },
      });

      res.status(201).json({
        success: true,
        message: "Content block created successfully",
        data: newBlock,
      });
    } catch (error) {
      console.error("Error in createContentBlock:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },

  // ============================================================================
  // ACCIÓN: obtenerBloquesPorModulo
  // ============================================================================
  getContentBlocksByModule: async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const { moduleId } = req.params;

      // Extraer bloques de contenido ordenados por su secuencia de aparición
      const contentBlocks = await prisma.contentBlock.findMany({
        where: {
          moduleId: String(moduleId),
        },
        orderBy: {
          appearanceOrder: "asc",
        },
      });

      res.status(200).json({
        success: true,
        data: contentBlocks,
      });
    } catch (error) {
      console.error("Error in getContentBlocksByModule:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },
};
