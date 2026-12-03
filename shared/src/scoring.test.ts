import { describe, expect, it } from "vitest";
import { controlError, gradeError, TOLERANCES, scorePatch, quizPassed, QUIZ_PASS_SCORE, type ScoreResult, type ControlResult, type Band } from "./scoring.js"
import { DEFAULT_PATCH, type Patch } from "./patch.js";
import { CHAPTER_1_QUIZ, CHAPTER_1_LESSONS } from "./content/chapter1.js";
import { CHAPTER_2_QUIZ, CHAPTER_2_LESSONS } from "./content/chapter2.js";

describe("controlError", () => {
    it("log2: one tolerance off is e = 1", () => {
        const e = controlError(TOLERANCES.filterCutoff, 1000, 1000 * 2 ** (1 / 2))
        expect(e).toBeCloseTo(1)
    })

    it("linear: 0.05 off on sustain is e = 1", () => {
        const e = controlError(TOLERANCES.ampSustain, 0.8, 0.85)
        expect(e).toBeCloseTo(1)
    })

    it("time: 20% off is e = 1", () => {
        const e = controlError(TOLERANCES.ampAttack, 1000, 1200)
        expect(e).toBeCloseTo(1)
    })
    it("time floor: short times use 20 ms minimum", () => {
        const e = controlError(TOLERANCES.ampAttack, 1, 21)
        expect(e).toBeCloseTo(1)
    })
    it("exact match: correct answer is 0", () => {
        const e = controlError(TOLERANCES.osc1Waveform, "sine", "sine")
        expect(e).toBe(0)
    })
    it("exact miss: any incorrect answer is e =4", () => {
        const e = controlError(TOLERANCES.osc1Waveform, "sine", "square")
        expect(e).toBe(4)
    })
    it("throws: numeric rule given string", () => {
        expect(() => controlError(TOLERANCES.ampSustain, "sine", 0.5)).toThrow()
    })
})

describe("gradeError", () => {
    it("e = 1 is still a match", () => {
        expect(gradeError(1)).toEqual({ score: 1, band: "match" })
    })
    it("e = 2 is halfway through close", () => {
        expect(gradeError(2)).toEqual({ score: 0.5, band: "close" })

    })
    it("e = 3 is the last close, score 0", () => {
        expect(gradeError(3)).toEqual({ score: 0, band: "close" })
    })
    it("e just over 3 is far", () => {
        expect(gradeError(3.01)).toEqual({ score: 0, band: "far" }
        )
    })
})

describe("scorePatch", () => {
    it("one far control fails", () => {
        const attempt: Patch = { ...DEFAULT_PATCH, filterCutoff: 1000 }
        const r = scorePatch(DEFAULT_PATCH, attempt, ["filterCutoff"])
        expect(r.passed).toBe(false)
        expect(r.overall).toBe(0)
    })

    it("perfect", () => {
        const r = scorePatch(DEFAULT_PATCH, DEFAULT_PATCH, ["filterCutoff"])
        expect(r.passed).toBe(true)
        expect(r.overall).toBe(100)
    })

    it("ungraded controls are ignored", () => {
        const attempt: Patch = { ...DEFAULT_PATCH, osc1Waveform: "square" }
        const r = scorePatch(DEFAULT_PATCH, attempt, ["filterCutoff"])
        expect(r.passed).toBe(true)
        expect(r.overall).toBe(100)
    })

    it("weights", () => {
        const attempt: Patch = { ...DEFAULT_PATCH, filterCutoff: 20000 * 2 ** (-1) }
        const r = scorePatch(DEFAULT_PATCH, attempt, ["filterCutoff", "filterResonance"], { filterCutoff: 2 })
        expect(r.passed).toBe(false)
        expect(r.overall).toBeCloseTo(66.67, 1)
    })

    it("empty graded throws", () => {
        expect(() => scorePatch(DEFAULT_PATCH, DEFAULT_PATCH, [])).toThrow()
    })
})

describe("quizPassed", () => {
    const ctrl = (key: keyof Patch, band: Band): ControlResult => ({
        key, band, target: 0, attempt: 0, error: 0, score: 0
    })
    it("passes at the threshold", () => {
        const result: ScoreResult = { overall: QUIZ_PASS_SCORE, passed: false, controls: [ctrl("filterCutoff", "close")] }
        expect(quizPassed(result)).toBe(true)

    })

    it("fails just under threshold", () => {
        const result: ScoreResult = { overall: QUIZ_PASS_SCORE - 0.01, passed: false, controls: [ctrl("filterCutoff", "close")] }
        expect(quizPassed(result)).toBe(false)
    })

    it("fails on discrete miss even with high score", () => {
        const result: ScoreResult = { overall: 95, passed: false, controls: [ctrl("osc1Waveform", "far"), ctrl("filterCutoff", "match")] }
        expect(quizPassed(result)).toBe(false)
    })

    it("discrete match plus close knob passes", () => {
        const result: ScoreResult = { overall: 90, passed: false, controls: [ctrl("filterType", "match"), ctrl("filterCutoff", "close")] }
        expect(quizPassed(result)).toBe(true)
    })
})

type EdgeRow = { key: keyof Patch; target: number; inside: number; outside: number }
describe("match edges", () => {
    it.each<EdgeRow>([
        { key: "filterCutoff", target: 1000, inside: 1000 * 2 ** 0.49, outside: 1000 * 2 ** 0.51 },
        { key: "filterCutoff", target: 1000, inside: 1000 * 2 ** -0.49, outside: 1000 * 2 ** -0.51 },
        { key: "filterResonance", target: 0.5, inside: 0.5 + 0.09, outside: 0.5 + 0.11 },
        { key: "osc1Mix", target: 0.5, inside: 0.5 + 0.04, outside: 0.5 + 0.06 },
        { key: "osc2Detune", target: 0, inside: 0 + 4.9, outside: 0 + 5.1 },
        { key: "ampAttack", target: 1000, inside: 1000 + 190, outside: 1000 + 210 },
        { key: "ampAttack", target: 50, inside: 50 + 19, outside: 50 + 21 },
    ])("$key: $target -> $inside matches, $outside is close", ({ key, target, inside, outside }) => {
        expect(gradeError(controlError(TOLERANCES[key], target, inside)).band).toBe("match")
        expect(gradeError(controlError(TOLERANCES[key], target, outside)).band).toBe("close")
    })
})

const PIXEL = 1 / 200
type KnobMap = { toPos: (v: number) => number; fromPos: (p: number) => number }
const KNOBS: Partial<Record<keyof Patch, KnobMap>> = {
    filterCutoff: {
        toPos: (v) => Math.log(v / 20) / Math.log(1000),
        fromPos: (p) => 20 * 1000 ** p
    },
    filterResonance: {
        toPos: (v) => v,
        fromPos: (p) => p
    }
}
const REACH_ROWS = [...CHAPTER_1_LESSONS, ...CHAPTER_1_QUIZ, ...CHAPTER_2_LESSONS, ...CHAPTER_2_QUIZ]
    .flatMap((item) => item.unlockedParameters
        .filter((key) => TOLERANCES[key].kind !== "exact")
        .map((key) => ({ key, target: item.targetPatch[key] as number })))

describe("reachability", () => {
    it("has knob targets to check", () => {
        expect(REACH_ROWS.length).toBeGreaterThan(0)
    })
    it.each(REACH_ROWS)("$key target $target is reachable", ({ key, target }) => {
        const knob = KNOBS[key]
        expect(knob, `no knob mapping for ${key}`).toBeDefined()
        const p = knob!.toPos(target)
        for (const near of [p - PIXEL / 2, p + PIXEL / 2]) {
            const clamp = Math.min(1, Math.max(0, near))
            const value = knob!.fromPos(clamp)
            expect(gradeError(controlError(TOLERANCES[key], target, value)).band).toBe("match")
        }
    })
})

describe("realistic patch", () => {
    const target: Patch = { ...DEFAULT_PATCH, osc1Waveform: "sawtooth", filterType: "lowpass", filterCutoff: 811, filterResonance: 0.3 }
    const graded: (keyof Patch)[] = ["osc1Waveform", "filterType", "filterCutoff", "filterResonance"]
    it("near miss knobs still pass both rules", () => {
        const attempt: Patch = { ...target, filterCutoff: 700, filterResonance: 0.35 }
        const r = scorePatch(target, attempt, graded)
        expect(r.passed).toBe(true)
        expect(r.overall).toBe(100)
        expect(quizPassed(r)).toBe(true)
    })

    it("one octave off: fails lesson but passes quiz", ()=>{
        const attempt: Patch = {...target, filterCutoff: 811/2 }
        const r = scorePatch(target, attempt, graded)
        expect(r.passed).toBe(false)
        expect(r.overall).toBeCloseTo(87.5)
        expect(quizPassed(r)).toBe(true)
    })

    it("wrong filter type fails both", ()=>{
        const attempt: Patch = {...target, filterType: "highpass"}
        const r = scorePatch(target, attempt, graded)
        expect(r.passed).toBe(false)
        expect(r.overall).toBe(75)
        expect(quizPassed(r)).toBe(false)
    })
})