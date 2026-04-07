import { Router } from "express";
import { authController } from "../controllers/auth.controller";

// ============================================================================
// ACCIÓN: instanciarEnrutadorAutenticacion
// ============================================================================
const authRouter = Router();

// ============================================================================
// ACCIÓN: definirRutaRegistrarAdmin
// ============================================================================
authRouter.post("/register", authController.registerAdmin);

// ============================================================================
// ACCIÓN: definirRutaIniciarSesion
// ============================================================================
authRouter.post("/login", authController.loginAdmin);

export default authRouter;
