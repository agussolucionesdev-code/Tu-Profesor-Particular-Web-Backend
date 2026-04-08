import { Router } from "express";
import { subjectController } from "../controllers/subject.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// ============================================================================
// MOUNT: Subject Endpoints
// ============================================================================

// ACTION: Create a new subject
// ENFORCE: Admin authentication required
router.post("/", authMiddleware.verifyAdmin, subjectController.createSubject);

// ACTION: Retrieve all subjects
// ENFORCE: Admin authentication required
router.get("/", authMiddleware.verifyAdmin, subjectController.getSubjects);

// ACTION: Update a subject
router.put("/:id", authMiddleware.verifyAdmin, subjectController.updateSubject);

// ACTION: Delete a subject
router.delete(
  "/:id",
  authMiddleware.verifyAdmin,
  subjectController.deleteSubject,
);

export default router;
