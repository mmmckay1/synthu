/**
 * ensureUser creates the user's row in the users table the first time they save anything.
 * @module user
 */

import { db } from "./db/index.js"
import { users } from "./db/schema.js"

export async function ensureUser(userId: string) {
    await db.insert(users).values({ userId, username: `user-${userId.slice(0, 8)}` }).onConflictDoNothing({ target: users.userId})
}