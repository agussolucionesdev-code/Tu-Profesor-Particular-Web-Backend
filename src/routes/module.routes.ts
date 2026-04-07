import { Router } from "express";
import { moduleController } from "../controllers/module.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ACCIÓN: instanciarEnrutadorModulos
// ============================================================================
const moduleRouter = Router();

// ============================================================================
// ACCIÓN: definirRutaCrearModuloProtegida
// ============================================================================
moduleRouter.post(
  "/",
  authMiddleware.verifyAdmin,
  moduleController.createModule,
);

// ============================================================================
// ACCIÓN: definirRutaObtenerModulosPublica
// ============================================================================
moduleRouter.get("/subject/:subjectId", moduleController.getModulesBySubject);

export default moduleRouter;
