import express from "express";
import cors from "cors";
import mainRouter from "./routes/index";

// ============================================================================
// CONFIGURACIÓN: Inicializar Express
// ============================================================================
const app = express();

// ============================================================================
// 1. MIDDLEWARES GLOBALES (El "Traductor")
// IMPORTANTE: Tienen que ir SIEMPRE antes de las rutas
// ============================================================================
app.use(cors());

// Esta es la línea mágica que evita el error "undefined". Parsea el JSON a req.body
app.use(express.json());

// Por buenas prácticas, agregamos soporte para datos codificados en URL
app.use(express.urlencoded({ extended: true }));

// ============================================================================
// 2. ENRUTAMIENTO PRINCIPAL
// IMPORTANTE: Las rutas van DESPUÉS de que el body ya fue traducido
// ============================================================================
app.use("/api", mainRouter);

// ============================================================================
// EXPORTACIÓN
// ============================================================================
export default app;
