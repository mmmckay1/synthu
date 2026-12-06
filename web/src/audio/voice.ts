/**
 * Each played note is a small Web Audio graph: osc1 into gain1 and osc2 into gain2, both gains into the filter, then the amp (envelope), then the output.
 * A new voice is built for every note, because a Web Audio oscillator can only be started once.
 * @module voice
 */

import type { FilterType, Patch } from "@synthu/shared"

/**
 * The audio nodes and envelope settings of one played note.
 */
export type Voice = {
    /** The base pitch in Hz. */
    freq: number
    osc1: OscillatorNode
    osc2: OscillatorNode
    gain1: GainNode
    gain2: GainNode
    filter: BiquadFilterNode
    amp: GainNode
    /** The next four are a snapshot of the envelope taken at noteOn, so noteOff can work out the current volume itself (see envelopeLevel). */
    startTime: number
    attackSec: number
    decaySec: number
    sustain: number
}

/**
 * Maps the 0 to 1 resonance knob to the filter's Q value.
 * 
 * @remarks
 * Q means different things for different filter types in Web Audio. For lowpass and highpass it is a peak in decibels so a straight line from -3 to 20 works.
 * For bandpass, it is the width of the band which needs an exponential curve from 0.5 to 20 to sound even. For none it is irrelevant and returns 1.
 * 
 */
function resonanceToQ(resonance: number, type: FilterType): number{
    switch(type){
        case "lowpass":
        case "highpass":
            return (-3 + 23*resonance)
        case "bandpass":
            return (0.5*40**resonance)
        case "none":
            return 1
    }
}

/**
 * Works out the amp level at any given time from the snapshot.
 * 
 * @remarks
 * Firefox does not update gain.value while a ramp is running, so reading it mid-attack gives a wrong level and releasing from it creates an audible click. 
 * Calculating the level here avoids that. It assumes the same straight-line attack and decay that noteOn schedules.
 * @example
 * With a 100 ms attack, 50 ms after the start the level is 0.5.
 * 
 */
function envelopeLevel(voice: Voice, time: number): number{
    const elapsed = time - voice.startTime
    if (elapsed < voice.attackSec){
        return elapsed/voice.attackSec
    }
    const decayElapsed = elapsed -voice.attackSec
    if (decayElapsed<voice.decaySec){
        const fraction = decayElapsed/voice.decaySec
        return 1+(voice.sustain-1)*fraction
    }
    return voice.sustain
}

/**
 * Applies knob changes to a note that is already playing.
 * 
 * @remarks
 * - setTargetAtTime glides every change over 10 ms (smooth const), which prevents clicks when a knob moves while a note is playing.
 * - Waveform and filter type are only assigned when they change, because Firefox resets the node and makes a crackling sound on any assignment, even the same value.
 * - "none" becomes "allpass", because Web Audio has no off switch for a filter, and allpass lets every frequency through.
 */
export function updateVoice(ctx: AudioContext, voice: Voice, patch: Patch): void{
    const now = ctx.currentTime
    const smooth = 0.01

    voice.gain1.gain.setTargetAtTime(patch.osc1Mix, now, smooth)
    voice.gain2.gain.setTargetAtTime(patch.osc2Mix, now, smooth)
    voice.osc1.frequency.setTargetAtTime(voice.freq*2**patch.osc1Octave, now, smooth)
    voice.osc2.frequency.setTargetAtTime(voice.freq*2**patch.osc2Octave, now, smooth)
    voice.osc2.detune.setTargetAtTime(patch.osc2Detune, now, smooth)
    voice.filter.Q.setTargetAtTime(resonanceToQ(patch.filterResonance, patch.filterType), now, smooth)
    voice.filter.frequency.setTargetAtTime(patch.filterCutoff, now, smooth)

    if (voice.osc1.type !== patch.osc1Waveform){
        voice.osc1.type = patch.osc1Waveform
    }
    if (voice.osc2.type !== patch.osc2Waveform){
        voice.osc2.type = patch.osc2Waveform
    }
    const filterType: BiquadFilterType = patch.filterType === "none" ? "allpass": patch.filterType
    if (voice.filter.type !== filterType){
        voice.filter.type = filterType
    }
}

/**
 * Builds and starts one voice.
 * 
 * @remarks
 * - Patch times are in ms, while Web Audio uses seconds. 
 * - Each octave doubles the frequency, hence freq*2**octave. 
 * - The envelope ramps from 0 to 1 over the attack, then to sustain over the decay. 
 * @returns the voice, which the caller keeps for updateVoice and noteOff
 */
export function noteOn(ctx: AudioContext, patch: Patch, freq: number, output: AudioNode): Voice {
    const now = ctx.currentTime
    const attackSec = patch.ampAttack/1000
    const decaySec = patch.ampDecay/1000
    const sustain = patch.ampSustain

    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const gain1 = ctx.createGain()
    const gain2 = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    const amp = ctx.createGain()

    osc1.connect(gain1)
    osc2.connect(gain2)
    gain1.connect(filter)
    gain2.connect(filter)
    filter.connect(amp)
    amp.connect(output)

    osc1.type = patch.osc1Waveform
    osc2.type = patch.osc2Waveform
    osc1.frequency.value = freq * (2**(patch.osc1Octave))
    osc2.frequency.value = (freq * (2**(patch.osc2Octave)))
    osc2.detune.value = patch.osc2Detune
    gain1.gain.value = (patch.osc1Mix)
    gain2.gain.value = (patch.osc2Mix)
    filter.frequency.value = (patch.filterCutoff)
    filter.type = (patch.filterType) === 'none' ? 'allpass' : patch.filterType
    filter.Q.value = resonanceToQ(patch.filterResonance, patch.filterType)

    amp.gain.setValueAtTime(0, now)
    amp.gain.linearRampToValueAtTime(1, now + attackSec)
    amp.gain.linearRampToValueAtTime(patch.ampSustain, now + attackSec + decaySec)

    osc1.start(now)
    osc2.start(now)
    return { osc1, osc2, gain1, gain2, filter, amp, freq, attackSec, decaySec, sustain, startTime: now}
}

/**
 * Starts the release and stops the oscillators when it ends.
 * 
 * @remarks
 * - The release starts from envelopeLevel rather than gain.value (see Firefox bug above), and it does not use cancelAndHoldAtTime, because Firefox does not support it.
 * - Pitfall: Call it only once per voice, since stopping an oscillator twice throws. Callers drop the voice right after.
 */
export function noteOff(ctx: AudioContext, voice: Voice, patch: Patch): void {
    const now = ctx.currentTime
    const releaseSec = patch.ampRelease/1000
    voice.amp.gain.cancelScheduledValues(now)
    voice.amp.gain.setValueAtTime(envelopeLevel(voice, now), now)
    voice.amp.gain.linearRampToValueAtTime(0, now + releaseSec)
    voice.osc1.stop(now+releaseSec)
    voice.osc2.stop(now+releaseSec)
}