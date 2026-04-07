import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/db";

export const authController = {
  // ============================================================================
  // ACCIÓN: registrarAdministrador
  // Propósito: Crear tu usuario maestro (Solo lo usarás una vez)
  // ============================================================================
  registerAdmin: async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;

      // Verificar si ya existe un administrador
      const existingAdmin = await prisma.adminUser.findUnique({
        where: { email },
      });

      if (existingAdmin) {
        res
          .status(400)
          .json({ success: false, message: "Admin already exists" });
        return;
      }

      // Encriptar la contraseña (salt rounds: 10)
      const hashedPassword = await bcrypt.hash(password, 10);

      // Guardar en la base de datos
      const newAdmin = await prisma.adminUser.create({
        data: {
          email,
          password: hashedPassword,
        },
      });

      res.status(201).json({
        success: true,
        message: "Admin created successfully",
        data: { id: newAdmin.id, email: newAdmin.email },
      });
    } catch (error) {
      console.error("Error in registerAdmin:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },

  // ============================================================================
  // ACCIÓN: iniciarSesionAdministrador
  // Propósito: Validar credenciales y emitir el Token JWT
  // ============================================================================
  loginAdmin: async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;

      // Buscar administrador en la base de datos
      const admin = await prisma.adminUser.findUnique({
        where: { email },
      });

      if (!admin) {
        res.status(404).json({ success: false, message: "Admin not found" });
        return;
      }

      // Comparar contraseña ingresada con la encriptada
      const isPasswordValid = await bcrypt.compare(password, admin.password);

      if (!isPasswordValid) {
        res
          .status(401)
          .json({ success: false, message: "Invalid credentials" });
        return;
      }

      // Generar Token JWT (Firma digital válida por 24 horas)
      const secret = process.env.JWT_SECRET || "fallback_secret";
      const token = jwt.sign({ id: admin.id, role: "ADMIN" }, secret, {
        expiresIn: "24h",
      });

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
      });
    } catch (error) {
      console.error("Error in loginAdmin:", error);
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  },
};
