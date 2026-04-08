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

contentBlockRouter.patch(
  "/lesson/:lessonId/reorder",
  authMiddleware.verifyAdmin,
  contentBlockController.reorderLessonContentBlocks,
);

contentBlockRouter.get(
  "/lesson/:lessonId",
  authMiddleware.verifyAdmin,
  contentBlockController.getContentBlocksByLesson,
);

contentBlockRouter.put(
  "/:id",
  authMiddleware.verifyAdmin,
  contentBlockController.updateContentBlock,
);

contentBlockRouter.delete(
  "/:id",
  authMiddleware.verifyAdmin,
  contentBlockController.deleteContentBlock,
);

export default contentBlockRouter;
