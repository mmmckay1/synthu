/**
 * The single database connection, shared by every route and the seed script. max: 5 keeps the pool small for the free Supabase pooler.
 * @module db
 */
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schema.js"
import { env } from "../env.js"

export const client = postgres(env.DATABASE_URL, { max: 5 })
export const db = drizzle(client, { schema })