import { Router } from "express";
import authRouter from "./auth.routes";
import subjectRouter from "./subject.routes";
import moduleRouter from "./module.routes";
import contentBlockRouter from "./contentBlock.routes";
import courseRouter from "./course.routes";
import lessonRouter from "./lesson.routes";

// ============================================================================
// ROUTER: API entry point
// ============================================================================
const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/subjects", subjectRouter);
mainRouter.use("/courses", courseRouter);
mainRouter.use("/modules", moduleRouter);
mainRouter.use("/lessons", lessonRouter);
mainRouter.use("/content-blocks", contentBlockRouter);

export default mainRouter;
