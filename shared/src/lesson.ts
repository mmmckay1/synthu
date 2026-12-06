/**
 * This file contains lesson and chapter types, plus lessonStartPatch which builds the starting patch for a lesson or quiz.
 * @module lesson
 */

import { DEFAULT_PATCH, type Patch } from "./patch.js"

/** A lesson as written in the chapter content files. */
export type Lesson = {
    title: string
    introText: string
    targetPatch: Patch
    /** The user can only change the parameters that are the subject of the chapter, and they are the only ones graded. */
    unlockedParameters: (keyof Patch)[]
    /** Explanation is shown after the user either passes or gives up. */
    explanation: string,
    /** An optional startPatch can be set if the default patch is too close to the target and is already close or passing. */
    startPatch?: Partial<Patch> | null
}

/** Resets one control back to start value from either startPatch or default.
 * 
 * @remarks
 * Use of generic because TypeScript cannot tell which value type belongs to which key. The generic ties the key and its value together.
 */
function resetToStart<K extends keyof Patch>(patch: Patch, key: K, startPatch?: Partial<Patch> | null): void {
    patch[key] = startPatch?.[key] ?? DEFAULT_PATCH[key]
}

/**
 * lessonStartPatch builds the patch a lesson or quiz starts on.
 * 
 * @remarks
 * - Locked controls copy the targetPatch so they always pass and the only adjustment on the user end is the unlocked parameters
 * - Unlocked controls start from either default or startPatch.
 * - It returns a new object and does not change the lesson's target.
 * @example
 * A lesson targeting a lowpass at 811 Hz with only cutoff unlocked starts with everything else matching the target except cutoff which starts at default. 
 */
export function lessonStartPatch(lesson: Pick<Lesson, "targetPatch" | "unlockedParameters" | "startPatch">): Patch {
    const start = {...lesson.targetPatch}
    for(const key of lesson.unlockedParameters){
        resetToStart(start, key, lesson.startPatch)    
    }
    return start
}

/** A lesson as stored in the database and sent by the API. */
export type LessonRecord = Lesson & {
    lessonId: number
    chapterId: number
    /** Its order within the chapter, unique per chapter, and what the sequential lesson locks follow. */
    number: number
}

/** A chapter as stored in the database and sent by the API. */
export type ChapterRecord = {
    /** The database ID number for the chapter */
    chapterId: number
    /** The number as it appears sequentially in the learning tab. This can differ from chapterId, so show number to users */
    number: number
    title: string
    introText: string
}