/**
 * Tells drizzle-kit where the schema is and where to write migrations.
 * @module drizzle-config
 */
/// <reference types="node" />
import { defineConfig } from "drizzle-kit"

process.loadEnvFile()
export default defineConfig ({
    dialect: "postgresql",
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    dbCredentials: { url: process.env.DATABASE_URL! }
})
