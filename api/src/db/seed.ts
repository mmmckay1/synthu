/**
 * Loads every chapter, lesson and quiz question from the shared content files into the database.
 * @module db/seed
 */
import { db, client } from "./index.js"
import { chapters, lessons, quizQuestions } from "./schema.js"
import { CHAPTER_1, CHAPTER_1_LESSONS, CHAPTER_2, CHAPTER_2_LESSONS, CHAPTER_1_QUIZ, CHAPTER_2_QUIZ } from "@synthu/shared"

const CONTENT = [
    { chapter: CHAPTER_1, chapterLessons: CHAPTER_1_LESSONS, quiz: CHAPTER_1_QUIZ },
    { chapter: CHAPTER_2, chapterLessons: CHAPTER_2_LESSONS, quiz: CHAPTER_2_QUIZ }
]

for (const { chapter: content, chapterLessons, quiz } of CONTENT) {
    const [chapter] = await db.insert(chapters).values(content).onConflictDoUpdate({ target: chapters.number, set: { ...content } }).returning()
    for (const lesson of chapterLessons) {
        await db.insert(lessons).values({ ...lesson, chapterId: chapter.chapterId }).onConflictDoUpdate({ target: [lessons.chapterId, lessons.number], set: { ...lesson } })
    }
    for (const q of quiz){
        await db.insert(quizQuestions).values({ ...q, chapterId: chapter.chapterId }).onConflictDoUpdate({ target: [quizQuestions.chapterId, quizQuestions.number], set: { ...q} })
    }
}
console.log("Seeded")
await client.end() 
