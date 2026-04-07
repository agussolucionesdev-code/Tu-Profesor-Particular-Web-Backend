import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// ============================================================================
// ACCIÓN: extenderInterfazPeticion
// Propósito: Permitir que TypeScript acepte datos inyectados en la petición
// ============================================================================
export interface AuthRequest extends Request {
  adminData?: any;
}

export const authMiddleware = {
  // ============================================================================
  // ACCIÓN: verificarTokenAcceso
  // Propósito: Validar la identidad del administrador antes de ejecutar la acción
  // ============================================================================
  verifyAdmin: (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
      // Extraer cabecera de autorización
      const authHeader = req.headers.authorization;

      // Verificar existencia de la cabecera y el formato Bearer
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401).json({
          success: false,
          message: "Access denied. No token provided.",
        });
        return;
      }

      // Aislar el token de la cadena
      const token = authHeader.split(" ")[1];
      const secret = process.env.JWT_SECRET || "fallback_secret";

      // Validar firma criptográfica
      const decoded = jwt.verify(token, secret);
      req.adminData = decoded;

      // Habilitar avance al siguiente controlador
      next();
    } catch (error) {
      res
        .status(401)
        .json({ success: false, message: "Invalid or expired token." });
    }
  },
};
