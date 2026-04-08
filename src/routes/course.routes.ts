import { Router } from "express";
import { courseController } from "../controllers/course.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

// ============================================================================
// ROUTER: Courses
// ============================================================================
const courseRouter = Router();

courseRouter.get("/published", courseController.getPublishedCourses);
courseRouter.get("/", authMiddleware.verifyAdmin, courseController.getCourses);
courseRouter.get("/:id", authMiddleware.verifyAdmin, courseController.getCourseById);
courseRouter.post("/", authMiddleware.verifyAdmin, courseController.createCourse);
courseRouter.put("/:id", authMiddleware.verifyAdmin, courseController.updateCourse);
courseRouter.delete(
  "/:id",
  authMiddleware.verifyAdmin,
  courseController.archiveCourse,
);

export default courseRouter;
