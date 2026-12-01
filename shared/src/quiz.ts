import { type Patch } from "./patch.js";

export type QuizQuestion = {
    number: number,
    targetPatch: Patch,
    unlockedParameters: (keyof Patch)[],
    startPatch?: Partial<Patch> | null
}

