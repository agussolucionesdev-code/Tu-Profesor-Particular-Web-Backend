import { Router } from "express";
import { contentBlockController } from "../controllers/contentBlock.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ACCIÓN: instanciarEnrutadorBloques
// ============================================================================
const contentBlockRouter = Router();

// ============================================================================
// ACCIÓN: definirRutaCrearBloqueProtegida
// ============================================================================
contentBlockRouter.post(
  "/",
  authMiddleware.verifyAdmin,
  contentBlockController.createContentBlock,
);

// ============================================================================
// ACCIÓN: definirRutaObtenerBloquesPublica
// ============================================================================
contentBlockRouter.get(
  "/module/:moduleId",
  contentBlockController.getContentBlocksByModule,
);

export default contentBlockRouter;
