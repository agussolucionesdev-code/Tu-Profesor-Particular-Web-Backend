import { z } from "zod";

export const adminCredentialsSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
});
