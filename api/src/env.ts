/**
 * Reads and checks the environment variables at startup, so a missing one fails fast with a clear error.
 * @module env
 */

import { z } from "zod"

export const EnvSchema = z.object({
    DATABASE_URL: z.url(),
    PORT: z.coerce.number().int().default(3000),
    CORS_ORIGINS: z.string().default("http://localhost:5173"),
    SUPABASE_URL: z.url()
})

export const env = EnvSchema.parse(process.env)