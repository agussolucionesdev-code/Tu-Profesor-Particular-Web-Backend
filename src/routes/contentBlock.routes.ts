import { Router } from "express";
import { contentBlockController } from "../controllers/contentBlock.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ROUTER: Progressive content blocks
// ============================================================================
const contentBlockRouter = Router();

contentBlockRouter.post(
  "/",
  authMiddleware.verifyAdmin,
  contentBlockController.createContentBlock,
);

contentBlockRouter.get(
  "/module/:moduleId",
  contentBlockController.getContentBlocksByModule,
);

export default contentBlockRouter;
