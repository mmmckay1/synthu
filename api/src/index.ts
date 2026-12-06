/**
 * The Express API that runs on Render. Content routes (lessons, chapters, quiz questions, health) are public. 
 * Anything about a user goes through requireAuth. Request bodies are checked with Zod, and scoring runs here with 
 * the same shared code the browser uses, so a result can never be faked from the browser.
 * @module api
 */

import express, { type Request, type Response, type NextFunction } from 'express';
import { env } from "./env.js"
import { db } from "./db/index.js"
import { attempts, lessons, chapters, quizQuestions, quizAnswers } from "./db/schema.js"
import { asc, eq, and, or, count } from 'drizzle-orm';
import cors from "cors"
import { requireAuth } from './auth.js';
import { ensureUser } from './user.js';
import { PatchSchema, scorePatch, quizPassed } from '@synthu/shared';
import { z } from "zod"


const app = express();
/** Only the site addresses listed in CORS_ORIGINS may call the API from a browser. */
app.use(cors({ origin: env.CORS_ORIGINS.split(",")}))
app.use(express.json())

/** attemptBody and quizAnswerBody are Zod shapes for the two POST bodies. PatchSchema rejects missing or out-of-range values before scoring. */
const attemptBody = z.object({ lessonId: z.number().int().positive(), patch: PatchSchema, gaveUp: z.boolean().default(false)})
const quizAnswerBody = z.object({ questionId: z.number().int().positive(), patch: PatchSchema})

/**
 * The server scores against the target stored in the database and ignores any score the browser might send. 
 * A give-up is saved (it counts as an attempt and completes the lesson) but never as passed. 
 * ensureUser creates the user's row on their first save, because attempts reference the users table.
 */
app.post('/attempts', requireAuth, async (req, res) => {
    const parsed = attemptBody.safeParse(req.body)
    if (!parsed.success){
        res.status(400).json({ error: "Invalid attempt", issues: parsed.error.issues})
        return
    }
    const { lessonId, patch, gaveUp } = parsed.data
    const userId = res.locals.userId
    await ensureUser(userId)
    const [lesson] = await db.select().from(lessons).where(eq(lessons.lessonId, lessonId))
    if (!lesson){
        res.status(404).json({ error: "Lesson not found" })
        return
    }
    const result = scorePatch(lesson.targetPatch, patch, lesson.unlockedParameters)
    const passed = !gaveUp && result.passed
    await db.insert(attempts).values({ userId, lessonId, submittedPatch: patch, score: result.overall, passed, gaveUp})
    res.status(201).json({ ...result, passed})
})

/**
 * One try per question is enforced by the database: the unique (user_id, question_id) rule plus 
 * onConflictDoNothing().returning(). An empty result means the question was already answered, so it returns 409. 
 * Letting the database decide also covers two fast clicks, which a "check first, then insert" approach could miss.
 */
app.post('/quiz-answers', requireAuth, async (req, res) =>{
    const parsed = quizAnswerBody.safeParse(req.body)
    if(!parsed.success){
        res.status(400).json({ error: "Invalid quiz answer", issues: parsed.error.issues})
        return
    }
    const { questionId, patch } = parsed.data
    const userId = res.locals.userId
    await ensureUser(userId)
    const [question] = await db.select().from(quizQuestions).where(eq(quizQuestions.questionId, questionId))
    if (!question){
        res.status(404).json({ error: "Question not found"})
        return
    }
    const result = scorePatch(question.targetPatch, patch, question.unlockedParameters)
    const passed = quizPassed(result)
    const inserted = await db.insert(quizAnswers).values({ userId, questionId, submittedPatch: patch, score: result.overall, passed }).onConflictDoNothing().returning()
    if(inserted.length === 0){
        res.status(409).json({ error: "Already answered"})
        return
    }
    res.status(201).json({ ...result, passed})
})

/**
 * Render's health check, and a quick way to wake the free-tier service.
 */
app.get('/health', (_req, res): void =>{
    res.json({
        "ok": true,
    })
}
)

/**
 * GET /lessons, /chapters, /quiz-questions are public course content, sorted on the server so the web app never has to. 
 * Targets are sent to the browser on purpose so it can play the target sound. Quiz answers are scored and stored on the server, so a 
 * grade cannot be forged.
 */
app.get("/lessons", async (_req, res) => {
    const rows = await db.select().from(lessons).orderBy(asc(lessons.chapterId), asc(lessons.number))
    res.json(rows)
})

app.get("/chapters", async (_req, res) => {
    const rows = await db.select().from(chapters).orderBy(asc(chapters.number))
    res.json(rows)
})

app.get("/quiz-questions", async (_req, res) =>{
    const rows = await db.select().from(quizQuestions).orderBy(asc(quizQuestions.chapterId), asc(quizQuestions.number))
    res.json(rows)
})

/**
 * Returns only the logged-in user's answers, and only the fields quizGrade needs.
 */
app.get("/quiz-answers", requireAuth, async (_req, res) =>{
    const userId = res.locals.userId
    const rows = await db.select({ questionId: quizAnswers.questionId, score: quizAnswers.score, passed: quizAnswers.passed}).from(quizAnswers).where(eq(quizAnswers.userId, userId))
    res.json(rows)
})

/**
 * A lesson counts as completed once it has been passed or give up. Each lesson id is returned once.
 */
app.get("/completed", requireAuth, async (_req, res) =>{
        const userId = res.locals.userId
        const rows = await db.selectDistinct({ lessonId: attempts.lessonId }).from(attempts).where(and(eq(attempts.userId, userId), or(eq(attempts.passed, true),eq(attempts.gaveUp, true))))
        res.json(rows.map(r => r.lessonId))
})

/**
 * Attempts per lesson for the Profile page.
 */
app.get("/attempt-counts", requireAuth, async (_req, res) =>{
    const rows = await db.select({ lessonId: attempts.lessonId, count: count() }).from(attempts).where(eq(attempts.userId, res.locals.userId)).groupBy(attempts.lessonId)
    res.json(rows)
})

/**
 * Error handling, the last app.use. Database failure returns JSON 500 instead of crashing the server. 
 * Express 5 sends errors from async routes here automatically. Details go to server log only.
 */
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) =>{
    console.error(err)
    res.status(500).json({ error: "Something went wrong" })
})

/**
 * PORT comes from the environment, set by Render.
 */
app.listen(env.PORT, () =>{
    console.log(`Server is running on ${env.PORT}`)
}); 