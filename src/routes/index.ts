import { Router } from "express";
import authRouter from "./auth.routes";
import subjectRouter from "./subject.routes";
import moduleRouter from "./module.routes";
import contentBlockRouter from "./contentBlock.routes";

// ============================================================================
// ROUTER: API entry point
// ============================================================================
const mainRouter = Router();

mainRouter.use("/auth", authRouter);
mainRouter.use("/subjects", subjectRouter);
mainRouter.use("/modules", moduleRouter);
mainRouter.use("/content-blocks", contentBlockRouter);

export default mainRouter;
