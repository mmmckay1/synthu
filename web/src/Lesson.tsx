/**
 * One lesson: play the target and your patch, submit, give up after 4 attempts, review mode.
 * @module lesson
 */
import { lessonStartPatch, type LessonRecord, type Patch, type ScoreResult } from "@synthu/shared"
import { useState } from "react"
import { SynthPanel } from "./SynthPanel"
import { apiFetch } from "./api"
import { Link } from "react-router"
import { playPatch } from "./audio/preview"


const GIVE_UP_AFTER = 4



export function Lesson({ lesson, nextLessonId, onComplete, alreadyCompleted, chapterTitle }: { lesson: LessonRecord, nextLessonId: number | null, onComplete: () => void, alreadyCompleted: boolean, chapterTitle: string }) {
    const [patch, setPatch] = useState<Patch>(() => alreadyCompleted ? lesson.targetPatch : lessonStartPatch(lesson))
    const [attempts, setAttempts] = useState(0)
    const [result, setResult] = useState<ScoreResult | null>(null)
    const [gaveUp, setGaveUp] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [saving, setSaving] = useState(false)

    const done = result?.passed === true || gaveUp || alreadyCompleted

    const setParameter = <K extends keyof Patch>(key: K, value: Patch[K]) => {
        const next = { ...patch, [key]: value }
        setPatch(next)
    }



    const handleSubmit = async () => {
        setError(null)
        setSaving(true)
        try {
            const res = await apiFetch("/attempts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lessonId: lesson.lessonId, patch })
            })
            if (!res.ok) {
                setError("Couldn't save your attempt. Try again")
                return
            }
            const score: ScoreResult = await res.json()
            setResult(score)
            if (score.passed) {
                onComplete()
                setPatch(lesson.targetPatch)
            }
            setAttempts(a => a + 1)
        }
        catch { setError("Couldn't reach the server, check your connection and try again.") }
        finally { setSaving(false) }
    }

    const handleGiveUp = async () => {
        setError(null)
        setSaving(true)
        try {
            const res = await apiFetch("/attempts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lessonId: lesson.lessonId, patch, gaveUp: true })
            })
            if (!res.ok) {
                setError("Couldn't save, try again")
                return
            }
            setGaveUp(true)
            onComplete()
            setPatch(lesson.targetPatch)
        }
        catch { setError("Couldn't reach the server, check your connection and try again.") }
        finally { setSaving(false) }
    }

    return (<div className="lesson-page">
        <Link className="back-link" to={`/courses/${lesson.chapterId}`}>Back to Chapter</Link>
        <div className="card-frame">
            <h1 className="section">{chapterTitle}: Lesson {lesson.number}</h1>
        </div>
        <div className="section">
            <p>{lesson.introText}</p>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="lesson-actions">
            <button onClick={() => playPatch(lesson.targetPatch)}>Play Target</button>
            <button onClick={() => playPatch(patch)}>Play my patch</button>
            {!alreadyCompleted && <button onClick={() => void handleSubmit()} disabled={done || saving} >Submit</button>}
            {attempts >= GIVE_UP_AFTER && !done && <button onClick={() => void handleGiveUp()} disabled={saving}>Give Up?  </button>}
        </div>
        <div className="synth-body">
            <div className="panel">
                <SynthPanel patch={patch} onChange={setParameter} unlocked={done ? [] : lesson.unlockedParameters} />
            </div>
        </div>
        {(result || done) && (
            <div className="section">
                {result && (
                    <>
                        <h2>{gaveUp ? "Here's the correct patch:" : result.passed ? "Matched!" : result.controls.some(c => c.band === "far") ? "Not quite" : "Close!"}</h2>
                        {!done && <p>Attempts: {attempts}</p>}
                        {gaveUp && <ul>{lesson.unlockedParameters.map(k => <li key={k}>{k}:  {lesson.targetPatch[k]} </li>)}</ul>}
                    </>
                )}
                {done && <p><strong>Explanation:</strong> {lesson.explanation}</p>}
                {done && (nextLessonId !== null ? <Link className="back-link" to={`/courses/${lesson.chapterId}/${nextLessonId}`}>Next Lesson</Link> : <Link className="back-link" to={`/courses/${lesson.chapterId}/quiz`}>Take the Quiz</Link>)}

            </div>
        )}
    </div>
    )
}

