import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";

// ============================================================================
// ACCIÓN: cargarVariablesEntorno
// ============================================================================
dotenv.config();

const connectionString = process.env.DATABASE_URL;

// ============================================================================
// ACCIÓN: instanciarPoolConexiones
// ============================================================================
const pool = new Pool({ connectionString });

// ============================================================================
// ACCIÓN: crearAdaptadorPostgres
// ============================================================================
const adapter = new PrismaPg(pool);

// ============================================================================
// ACCIÓN: instanciarClientePrisma
// ============================================================================
const prisma = new PrismaClient({ adapter });

// ============================================================================
// ACCIÓN: exportarClienteModulo (ESTA ES LA LÍNEA QUE SOLUCIONA EL ERROR)
// ============================================================================
export default prisma;
