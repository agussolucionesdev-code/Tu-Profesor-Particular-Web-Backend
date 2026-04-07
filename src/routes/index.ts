import { Router } from "express";
import authRouter from "./auth.routes";
import subjectRouter from "./subject.routes";
import moduleRouter from "./module.routes";
import contentBlockRouter from "./contentBlock.routes";

// ============================================================================
// ACCIÓN: instanciarEnrutadorPrincipal
// ============================================================================
const mainRouter = Router();

// ============================================================================
// ACCIÓN: registrarRutasAutenticacion
// ============================================================================
mainRouter.use("/auth", authRouter);

// ============================================================================
// ACCIÓN: registrarRutasMaterias
// ============================================================================
mainRouter.use("/subjects", subjectRouter);

// ============================================================================
// ACCIÓN: registrarRutasModulos
// ============================================================================
mainRouter.use("/modules", moduleRouter);

// ============================================================================
// ACCIÓN: registrarRutasBloquesContenido
// ============================================================================
mainRouter.use("/content-blocks", contentBlockRouter);

// ============================================================================
// ACCIÓN: registrarRutasMaterias
mainRouter.use("/subjects", subjectRouter);

export default mainRouter;
