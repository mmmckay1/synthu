import { type Patch } from "./patch.js";

export type QuizQuestion = {
    number: number,
    targetPatch: Patch,
    unlockedParameters: (keyof Patch)[],
    startPatch?: Partial<Patch> | null
}

export type QuizQuestionRecord = QuizQuestion & {
    questionId: number
    chapterId: number
}

export type QuizAnswerRecord = {
    questionId: number
    score: number
    passed: boolean
}