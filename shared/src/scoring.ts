/**
 * This file scores a user's attempt patch vs the target patch.
 * 
 * Each graded parameter uses TOLERANCES to get a controlError. gradeError turns the error into a band: match, close or far,
 *  and a score from 0-1. Then scorePatch turns it into an overall grade and determines if the user passed or not.
 * 
 * Error is measured in tolerance units, which differs depending on the type of parameter: log2, linear, time, and exact.
 * Unit of 1 means right at the edge of a match.
 * 
 * @module scoring
 */


import type { Patch } from "./patch.js"

/**  Match is error <=1, close is <=3, and far is >3 */
export type Band = "match" | "close" | "far"

/** The result for one graded control */
export type ControlResult = {
    key: keyof Patch
    target: Patch[keyof Patch]
    attempt: Patch[keyof Patch]
    /** tolerance units: 0 is perfect, 1 is edge of match */
    error: number
    /** 0 to 1 */
    score: number
    band: Band
}

/** The result of scoring an entire attempt */
export type ScoreResult = {
    controls: ControlResult[]
    /** Weighted average of control scores from 0 - 100 */
    overall: number
    /** Lesson rule: true only if all graded controls are match */
    passed: boolean
}

/** Describes the four types of rules; each parameter fits into one of these categories. */
export type ToleranceRule =
    /** Log2 is measured in octaves, each octave sounds like an equal step in pitch */
    | { kind: "log2"; tolerance: number }
    /** Linear is for those on a scale of 0-1 where there is a plain difference in values */
    | { kind: "linear"; tolerance: number }
    /** Time is for parameters that measure time */
    | { kind: "time"; minMs: number, ratio: number }
    /**Categorical parameters like waveform or integer parameter with small margin of error must be exact */
    | { kind: "exact" }

export const TOLERANCES: Record<keyof Patch, ToleranceRule> = {
    osc1Waveform: { kind: "exact" },
    osc2Waveform: { kind: "exact" },
    osc1Mix: { kind: "linear", tolerance: 0.05 },
    osc2Mix: { kind: "linear", tolerance: 0.05 },
    osc2Detune: { kind: "linear", tolerance: 5 },
    osc1Octave: { kind: "exact" },
    osc2Octave: { kind: "exact" },
    ampAttack: { kind: "time", minMs: 20, ratio: 0.2 },
    ampDecay: { kind: "time", minMs: 20, ratio: 0.2 },
    ampSustain: { kind: "linear", tolerance: 0.05 },
    ampRelease: { kind: "time", minMs: 20, ratio: 0.2 },
    filterType: { kind: "exact" },
    filterCutoff: { kind: "log2", tolerance: 1 / 2 },
    filterResonance: { kind: "linear", tolerance: 0.1 }
}

export function controlError(rule: ToleranceRule, target: Patch[keyof Patch], attempt: Patch[keyof Patch]): number {
    const MISS = 4

    if (rule.kind === "exact") {
        if (target === attempt) {
            return 0
        }
        return MISS
    }

    if ((typeof attempt !== "number") || (typeof target !== "number")) {
        throw new Error(`expected numbers, got ${target} and ${attempt}`)

    }

    switch (rule.kind) {
        case "log2":
            return (Math.abs(Math.log2(attempt / target)) / rule.tolerance)
        case "linear":
            return Math.abs((attempt - target) / rule.tolerance)
        case "time":
            return (Math.abs(attempt - target)) / Math.max(rule.minMs, rule.ratio * target)
    }

}

export function gradeError(e: number): { score: number, band: Band } {
    if (e <= 1) {
        return { score: 1, band: "match" }
    }
    if (e <= 3) {
        return { score: -0.5 * e + 1.5, band: "close" }
    }
    return { score: 0, band: "far" }
}

export function scorePatch(target: Patch, attempt: Patch, graded: (keyof Patch)[], weights?: Partial<Record<keyof Patch, number>>): ScoreResult {
    if (graded.length === 0) {
        throw new Error("Graded is empty")
    }

    const controls: ControlResult[] = graded.map((key) => {
        const rule = TOLERANCES[key]
        const e = controlError(rule, target[key], attempt[key])
        const { score, band } = gradeError(e)
        return { key, target: target[key], attempt: attempt[key], error: e, score, band }

    })



    let total = 0
    let totalWeight = 0
    for (const c of controls) {
        const w = weights?.[c.key] ?? 1
        total += (w * c.score)
        totalWeight += w
    }
    const overall = (total / totalWeight) * 100
    const passed = controls.every((c) => c.band === "match")
    return { controls, overall, passed }
}

export const QUIZ_PASS_SCORE = 80

export function quizPassed(result: ScoreResult): boolean {
    return (result.overall >= QUIZ_PASS_SCORE && result.controls.every(c => TOLERANCES[c.key].kind !== "exact" || c.band === "match"))
}