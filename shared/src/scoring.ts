/**
 * This file scores a user's attempt patch against the target patch.
 * 
 * Each graded parameter uses TOLERANCES to get a controlError. gradeError turns the error into a band: match, close or far,
 *  and a score from 0-1. Then scorePatch combines the control scores into an overall grade and determines whether the user passed.
 * 
 * Error is measured in tolerance units, which differs depending on the type of parameter: log2, linear, time, and exact.
 * An error of 1 means the attempt is right at the edge of a match.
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
    /** In tolerance units: 0 is perfect, 1 is edge of match */
    error: number
    /** From 0 to 1 */
    score: number
    band: Band
}

/** The result of scoring an entire attempt */
export type ScoreResult = {
    controls: ControlResult[]
    /** Weighted average of control scores from 0 to 100 */
    overall: number
    /** Lesson rule: true only if all graded controls are match. Quizzes use quizPassed instead. */
    passed: boolean
}

/** Describes the four types of rules; each parameter fits into one of these categories. */
export type ToleranceRule =
    /** Log2 is measured in octaves, because each octave sounds like an equal step in pitch */
    | { kind: "log2"; tolerance: number }
    /** Linear is for controls where an equal distance sounds equally large, such as levels from 0 to 1 and detune in cents. */
    | { kind: "linear"; tolerance: number }
    /** The allowed error grows with the target (ratio), with a floor of minMs, because a long release can be off by more milliseconds than a short attack.  */
    | { kind: "time"; minMs: number, ratio: number }
    /** Waveform and filter type are categories, and octave has only five values so these must exactly match. */
    | { kind: "exact" }

/** 
 * TOLERANCES lists the allowed error for each parameter in that parameter's units 
 * 
 * @remarks
 * - Cutoff: was originally 1/6 octave but that did not allow for much error due to how many pixels the knob drag covers per move. 1/2 offers more room.
 * - Resonance: 0.1. It was originally 0.05 but widened for the same reason as cutoff.
 * - Mix and sustain: 0.05, which is 5% of the range.
 * - Detune: 5 cents, as that is just over the threshold of what most people can hear.
 * - Times: Since the times in ms can vary greatly, the tolerance is 20% which is fair at both very short and very long values.
 * 
 * The scoring tests check that every lesson and quiz target is reachable with these knobs at these tolerances.
 * 
*/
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

/**
 * controlError measures how far away one attempt's value is from the target value.
 * 
 * @returns 0 is perfect, 1 is at the edge of (but still within) a match, and larger numbers are further off. Exact type returns either 0 or MISS.
 * @throws when the rule is not exact but the target or attempt is not a number. This covers programmer error, if TOLERANCES and patch schema disagree.
 * @remarks
 * - log2 uses the ratio of the values, so an octave above and an octave below return the same error.
 * - Time divides the difference by the larger of either minMs (20) or the ratio (.2) times the target. This gives the higher time values room for error.
 * @example
 * - Cutoff target of 1000 Hz, attempt of 1414 Hz is half an octave off, so the error is exactly 1
 * - Release target 50 ms, attempt of 70 ms: minMs (20) is more than target*ratio(50*.2) so the error is 1
 */
export function controlError(rule: ToleranceRule, target: Patch[keyof Patch], attempt: Patch[keyof Patch]): number {
    // MISS set to 4 because if one of the exact values is missed it is graded as "far", but still gets sent as JSON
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

/**
 * gradeError turns an error into a band and a score from 0 to 1.
 * 
 * @remarks
 * - Match is full credit up to an error of 1. Close falls in a straight line from 1 at an error of 1 to 0 at an error of 3 (-0.5*e + 1.5). 
 * - Far is anything above 3 and gets 0 credit.
 * @example
 * - An error of 2 is close and scores 0.5. An error of exactly 3 is still close but scores 0. 
 */
export function gradeError(e: number): { score: number, band: Band } {
    if (e <= 1) {
        return { score: 1, band: "match" }
    }
    if (e <= 3) {
        return { score: -0.5 * e + 1.5, band: "close" }
    }
    return { score: 0, band: "far" }
}

/**
 * scorePatch scores all the graded controls and combines them into one aggregate score.
 * 
 * @remarks
 * - Locked controls do not count, only the keys in graded are scored (the unlocked controls)
 * - weights is optional. The default is 1
 * - passed is the lesson rule, every graded control must be a match. Quizzes call quizPassed separately
 * @throws when graded is empty, because the average score would try to divide by zero.
 */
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

/**
 * The quiz pass rule
 *
 * @remarks
 * - A quiz question passes when all exact controls match and the overall score of the remaining controls is at least 80. 
 * - If any exact is wrong but everything else is correct, the question still fails.
 */
export function quizPassed(result: ScoreResult): boolean {
    return (result.overall >= QUIZ_PASS_SCORE && result.controls.every(c => TOLERANCES[c.key].kind !== "exact" || c.band === "match"))
}