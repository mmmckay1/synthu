import { describe, expect, it } from "vitest";
import { quizGrade, type QuizAnswerRecord } from "./quiz";

describe("quizGrade", () => {
    const ans = (questionId: number, score: number, passed: boolean): QuizAnswerRecord => ({ questionId, score, passed })
    const IDS = [1, 2, 3, 4]

    it("none answered: 0 passed, average 0", ()=>{
        expect(quizGrade(IDS, [])).toEqual({ passed: 0, total: 4, average: 0})
    })

    it("some answered: average counts only answers", ()=>{
        const answers = [ans(1, 100, true), ans(2, 60, false)]
        expect(quizGrade(IDS, answers)).toEqual({passed: 1, total: 4, average: 80})
    })

    it("all answered", ()=> {
        const answers = [ans(1, 100, true), ans(2,90,true), ans(3,80, true), ans(4, 50, false)]
        expect(quizGrade(IDS, answers)).toEqual({passed: 3, total: 4, average:80})
    })

    it("ignore other chapters", ()=>{
        const answers = [ans(1, 100, true), ans(9, 0, false)]
        expect(quizGrade(IDS, answers)).toEqual({passed: 1, total: 4, average: 100})
    })

})
