import { Router } from "express";
import { lessonController } from "../controllers/lesson.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ROUTER: Lessons
// ============================================================================
const lessonRouter = Router();

lessonRouter.post("/", authMiddleware.verifyAdmin, lessonController.createLesson);
lessonRouter.get(
  "/module/:moduleId",
  authMiddleware.verifyAdmin,
  lessonController.getLessonsByModule,
);
lessonRouter.get("/:id", authMiddleware.verifyAdmin, lessonController.getLessonById);
lessonRouter.put("/:id", authMiddleware.verifyAdmin, lessonController.updateLesson);
lessonRouter.delete(
  "/:id",
  authMiddleware.verifyAdmin,
  lessonController.archiveLesson,
);

export default lessonRouter;
