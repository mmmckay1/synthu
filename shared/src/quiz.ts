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

export function quizGrade(questionIds: number[], answers: QuizAnswerRecord[]){
    const mine = answers.filter(a =>  
        questionIds.includes(a.questionId)
    )
    const passed = mine.filter(a=>(a.passed)).length
    const average = mine.length ? mine.reduce((sum, a) => sum + a.score, 0) / mine.length : 0
    return{
        passed, total: questionIds.length, average
    }

}