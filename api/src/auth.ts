/**
 * Express middleware that checks the Supabase login token on every protected route. The check happens inside the API using 
 * Supabase's public keys, so there is no secret key stored in the API and no call to Supabase on each request.
 * @module auth
 */

import { createRemoteJWKSet, jwtVerify } from "jose";
import type { Request, Response, NextFunction } from "express";
import { env } from "./env.js";

/** Supabase's public signing keys. createRemoteJWKSet downloads them once and caches them, and fetches again if Supabase rotates its keys. */
const JWKS = createRemoteJWKSet(new URL(`${env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`))

/**
 * Lets the request through only when it carries a valid Supabase login token.
 * 
 * @remarks
 * - Expects an Authorization: Bearer header, which api.ts adds on the web side
 * - jwtVerify checks the signature and the expiry, plus the issuer (tokens from this Supabase project only) and the audience ("authenticated" means a logged-in user, not the public anon key).
 * - The token's sub is the Supabase user id. It is stored in res.locals.userId for the routes, so a route never trusts a user id sent in the request body.
 * - A bad token always gets the same "Invalid token" message, so the response does not tell an attacker which check failed. 
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {
        res.status(401).json({ error: "Missing token" })
        return
    }
    const token = header.slice(7) // 7 is the length of "Bearer " with the space
    try {
        const { payload } = await jwtVerify(token, JWKS, { issuer: `${env.SUPABASE_URL}/auth/v1`, audience: "authenticated" })
        if (!payload.sub) {
            res.status(401).json({ error: "Invalid token" })
            return
        }
        res.locals.userId = payload.sub
    }
    catch {
        res.status(401).json({ error: "Invalid token" })
        return
    }
    next()

}