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
app.use(cors({ origin: env.CORS_ORIGINS.split(",")}))
app.use(express.json())

const attemptBody = z.object({ lessonId: z.number().int().positive(), patch: PatchSchema, gaveUp: z.boolean().default(false)})
const quizAnswerBody = z.object({ questionId: z.number().int().positive(), patch: PatchSchema})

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

app.get('/health', (_req, res): void =>{
    res.json({
        "ok": true,
    })
}
)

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

app.get("/quiz-answers", requireAuth, async (_req, res) =>{
    const userId = res.locals.userId
    const rows = await db.select({ questionId: quizAnswers.questionId, score: quizAnswers.score, passed: quizAnswers.passed}).from(quizAnswers).where(eq(quizAnswers.userId, userId))
    res.json(rows)
})

app.get("/completed", requireAuth, async (_req, res) =>{
        const userId = res.locals.userId
        const rows = await db.selectDistinct({ lessonId: attempts.lessonId }).from(attempts).where(and(eq(attempts.userId, userId), or(eq(attempts.passed, true),eq(attempts.gaveUp, true))))
        res.json(rows.map(r => r.lessonId))
})

app.get("/attempt-counts", requireAuth, async (_req, res) =>{
    const rows = await db.select({ lessonId: attempts.lessonId, count: count() }).from(attempts).where(eq(attempts.userId, res.locals.userId)).groupBy(attempts.lessonId)
    res.json(rows)
})

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) =>{
    console.error(err)
    res.status(500).json({ error: "Something went wrong" })
})

app.listen(env.PORT, () =>{
    console.log(`Server is running on ${env.PORT}`)
}); 