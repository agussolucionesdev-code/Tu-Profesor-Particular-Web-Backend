import express from "express";
import cors from "cors";
import helmet from "helmet";
import mainRouter from "./routes/index";
import { env } from "./config/environment";

// ============================================================================
// CONFIGURATION: Express application
// ============================================================================
const app = express();

// ============================================================================
// GLOBAL MIDDLEWARES
// ============================================================================
app.use(helmet());

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// ============================================================================
// ROUTING
// ============================================================================
app.use("/api", mainRouter);

// ============================================================================
// EXPORT
// ============================================================================
export default app;
