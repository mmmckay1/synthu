import { getAudioContext, getSynthBus } from "./context"
import { noteOff, noteOn } from "./voice"
import { type Patch } from "@synthu/shared"
import { type Voice } from "./voice"

const NOTE_MS = 1000
let current: { voice: Voice, patch: Patch, timer: number } | null = null


export const playPatch = async (p: Patch) => {
    const ctx = getAudioContext()
    await ctx.resume()
    if (current) {
        clearTimeout(current.timer)
        noteOff(ctx, current.voice, current.patch)
    }
    const voice = noteOn(ctx, p, 220, getSynthBus())
    const timer = setTimeout(() => {
        noteOff(ctx, voice, p)
        current = null
    }, NOTE_MS)
    current = { voice, patch: p, timer }

}