/**
 * This file holds the types for chapter quizzes plus the quizGrade helper. One quiz per chapter so the questions belong to the chapter itself. 
 * quizGrade is shared by the end screen of quizzes and the Profile page so they show the same grade.
 * @module quiz
 */

import { type Patch } from "./patch.js";

/**
 * A question as written in the chapter content files.
 */
export type QuizQuestion = {
    /** order within the quiz itself */
    number: number,
    targetPatch: Patch,
    /** only the parameters that are the focus of the chapter are unlocked and graded; others are static */
    unlockedParameters: (keyof Patch)[],
    /** optional, only needed when default patch starts already passing or too close to the targetPatch. */
    startPatch?: Partial<Patch> | null
}

// a question as stored in the database and sent by the API
export type QuizQuestionRecord = QuizQuestion & {
    questionId: number
    chapterId: number
}

// Parts of a saved answer that are used for grading. 
export type QuizAnswerRecord = {
    questionId: number
    /** overall grade from 0 to 100 */
    score: number
    /** comes from quizPassed, decided on the server */
    passed: boolean
}

/**
 * quizGrade works out the overall grade from the user's saved answers.
 * @param questionIds - the chapter's question ids. Answers to other chapters' questions are filtered out.
 * @returns 
 * - passed: the number of passed questions
 * - total: number of questions in the quiz
 * - average: mean score of answered questions only. 0 if untaken.
 * @remarks
 * average uses answered questions only so an unfinished quiz's grade is not dragged down by the incomplete questions.
 * @example
 * A chapter with 4 questions where the user answered 2, scoring 100 and 60, gives average of 80
 */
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