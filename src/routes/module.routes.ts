import { Router } from "express";
import { moduleController } from "../controllers/module.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ROUTER: Learning modules
// ============================================================================
const moduleRouter = Router();

moduleRouter.post(
  "/",
  authMiddleware.verifyAdmin,
  moduleController.createModule,
);

moduleRouter.get("/subject/:subjectId", moduleController.getModulesBySubject);

export default moduleRouter;
