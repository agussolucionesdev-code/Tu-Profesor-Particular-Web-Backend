import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "./environment";

// ============================================================================
// INITIALIZATION: Environment Configuration
// ============================================================================
const connectionString = env.DATABASE_URL;

// ============================================================================
// CONFIGURATION: Hybrid Prisma Client Singleton with Driver Adapter
// ============================================================================
// CONTEXT: Instantiates the PostgreSQL Pool and Prisma Adapter securely,
// guaranteeing a single instance across hot-reloads (Nodemon) to prevent
// connection pool exhaustion (Memory Leaks).

const prismaClientSingleton = () => {
  // 1. Initialize the PostgreSQL connection pool
  const pool = new Pool({ connectionString });

  // 2. Initialize the Prisma Driver Adapter
  const adapter = new PrismaPg(pool);

  // 3. Construct and return the Prisma Client using the adapter
  return new PrismaClient({
    adapter,
    log: env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
};

// TYPE DECLARATION: Extend global object to cache the Prisma instance
declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

// ACTION: Instantiate a new client OR reuse the cached global instance
export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

// ACTION: Cache the instance in non-production environments to survive Nodemon restarts
if (env.NODE_ENV !== "production") {
  globalThis.prismaGlobal = prisma;
}
