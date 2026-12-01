    import { describe, it, expect } from "vitest";
    import { type Lesson, lessonStartPatch } from "./lesson.js"
    import { DEFAULT_PATCH, PatchSchema } from "./patch.js";
    import { scorePatch, quizPassed } from "./scoring.js"
    import { CHAPTER_1_LESSONS, CHAPTER_1_QUIZ } from "./content/chapter1.js"
    import { CHAPTER_2_LESSONS, CHAPTER_2_QUIZ } from "./content/chapter2.js"

    const TEST_LESSON: Lesson = {
        title:"test",
        introText:"test",
        explanation: "Test",
        targetPatch: { ...DEFAULT_PATCH, osc1Waveform: "sawtooth", filterCutoff: 1000},
        unlockedParameters: ["osc1Waveform"]
    }

    describe("lessonStartPatch", () =>{
        const lesson: Lesson = { ...TEST_LESSON, targetPatch: {...DEFAULT_PATCH, osc1Waveform: "square", filterCutoff: 1000, ampAttack: 200 }, unlockedParameters: ["osc1Waveform", "filterCutoff"]}
        const start = lessonStartPatch(lesson)
        it("keeps locked keys at target value", () =>{
            expect(start.ampAttack).toBe(lesson.targetPatch.ampAttack)
        })

        it("resets unlocked keys to default", ()=>{
            expect(start.osc1Waveform).toBe(DEFAULT_PATCH.osc1Waveform)
            expect(start.filterCutoff).toBe(DEFAULT_PATCH.filterCutoff)
        })

        it("test lesson does not start already passing", ()=>{
            const sampleStart = lessonStartPatch(TEST_LESSON)
            const result = scorePatch(TEST_LESSON.targetPatch, sampleStart, TEST_LESSON.unlockedParameters)
                expect(result.passed).toBe(false)
        })

        it("uses startPatch for unlocked keys", ()=>{
            const testLesson: Lesson = { 
                ...TEST_LESSON, targetPatch: { ...DEFAULT_PATCH, osc1Waveform: "sawtooth", ampAttack: 2000, filterCutoff: 19000 }, 
                unlockedParameters: ["osc1Waveform", "filterCutoff"], startPatch: { osc1Waveform: "square", ampAttack: 500}}
            const start = lessonStartPatch(testLesson)
            expect(start.osc1Waveform).toBe(testLesson.startPatch?.osc1Waveform)
            expect(start.filterCutoff).toBe(DEFAULT_PATCH.filterCutoff)
            expect(start.ampAttack).toBe(testLesson.targetPatch.ampAttack)
        })
    })

    describe("chapter 1 content", () =>{
        it.each(CHAPTER_1_LESSONS)("lesson $number does not start passing", (lesson) =>{
            const start = lessonStartPatch(lesson)
            const result = scorePatch(lesson.targetPatch, start, lesson.unlockedParameters)
            expect(result.passed).toBe(false)
        })
    })

    describe("chapter 2 content", () =>{
        it.each(CHAPTER_2_LESSONS)("lesson $number does not start passing", (lesson) =>{
            const start = lessonStartPatch(lesson)
            const result = scorePatch(lesson.targetPatch, start, lesson.unlockedParameters)
            expect(result.passed).toBe(false)
        })

        it.each(CHAPTER_2_LESSONS)("lesson $number has a filter on", (lesson) =>{
            expect(lesson.targetPatch.filterType).not.toBe("none")
        })
    })

    describe("all content", () =>{
        it.each([...CHAPTER_1_LESSONS, ...CHAPTER_2_LESSONS])("$title target is a valid patch", (lesson) => {
            PatchSchema.parse(lesson.targetPatch)
        })
    })

describe.each([ {name: "Chapter 1", quiz: CHAPTER_1_QUIZ }, { name: "Chapter 2", quiz: CHAPTER_2_QUIZ}])("$name quiz", ({ quiz }) => {
    it("checks numbering", ()=>{
        const num = quiz.map(q =>  q.number)
        expect(num).toEqual(quiz.map((_, i) => i+1))
    })

    it.each(quiz)("question $number target is a valid patch", q =>{
        expect(() => PatchSchema.parse(q.targetPatch)).not.toThrow()
    })

    it.each(quiz)("question $number does not start passing", q=>{
            const start = lessonStartPatch(q)
            const result = scorePatch(q.targetPatch, start, q.unlockedParameters)
            expect(quizPassed(result)).toBe(false)
    })
})