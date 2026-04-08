import { Router } from "express";
import rateLimit from "express-rate-limit";
import { authController } from "../controllers/auth.controller";

// ============================================================================
// ROUTER: Admin authentication
// ============================================================================
const authRouter = Router();

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

authRouter.post("/register", authController.registerAdmin);
authRouter.post("/login", loginRateLimiter, authController.loginAdmin);

export default authRouter;
