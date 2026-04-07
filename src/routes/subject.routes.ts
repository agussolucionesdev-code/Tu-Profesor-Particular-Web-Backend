import { Router } from "express";
import { createSubject, getSubjects } from "../controllers/subject.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Rutas protegidas
router.post("/", authMiddleware, createSubject);
router.get("/", authMiddleware, getSubjects);

export default router;
