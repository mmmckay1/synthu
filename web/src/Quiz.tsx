/**
 * A chapter quiz, one try per question, resumes at the first unanswered question.
 * @module quiz
 */
import { useParams } from "react-router";
import { useSession } from "./useSession";
import { useState, useEffect } from "react";
import { type QuizQuestionRecord, type QuizAnswerRecord, type LessonRecord, lessonStartPatch, quizGrade } from "@synthu/shared";
import { apiJson, apiFetch } from "./api";
import { Link } from "react-router";
import { type Patch } from "@synthu/shared";
import { SynthPanel } from "./SynthPanel";
import { type ScoreResult } from "@synthu/shared";
import { playPatch } from "./audio/preview";

export function Quiz() {
    const { chapterId } = useParams()
    const session = useSession()

    const [lessons, setLessons] = useState<LessonRecord[] | null>(null)
    const [completed, setCompleted] = useState<number[] | null>(null)
    const [questions, setQuestions] = useState<QuizQuestionRecord[] | null>(null)
    const [answers, setAnswers] = useState<QuizAnswerRecord[] | null>(null)
    const [pending, setPending] = useState<QuizAnswerRecord | null>(null)
    const [loadError, setLoadError] = useState<string | null>(null)

    useEffect(() => {
        if (session) {
            Promise.all([
                apiJson<LessonRecord[]>("/lessons"),
                apiJson<number[]>("/completed"),
                apiJson<QuizQuestionRecord[]>("/quiz-questions"),
                apiJson<QuizAnswerRecord[]>("/quiz-answers")
            ]).then(([l, done, q, a]) => {
                setLessons(l)
                setCompleted(done)
                setQuestions(q)
                setAnswers(a)
            }).catch(() => setLoadError("Could not load the quiz. Please reload the page."))

        }
    }, [session])

    let quizView

    if (session === undefined) {
        quizView = <p>Loading...</p>
    }

    else if (!session) {
        quizView = <p><Link to="/profile">Log in</Link> to take quizzes</p>
    }

    else if (loadError) {
        quizView = <p className="error">{loadError}</p>;
    }

    else if (!lessons || !completed || !questions || !answers) {
        quizView = <p>Loading quiz....</p>
    }

    else {
        const chapterLessons = lessons.filter(l => l.chapterId === Number(chapterId))
        const chapterQuestions = questions.filter(q => q.chapterId === Number(chapterId))
        const unlocked = chapterLessons.every(l => completed.includes(l.lessonId))

        if (!unlocked) {
            quizView = <p>Finish all lessons in chapter!</p>
        }
        else {
            const current = chapterQuestions.find(q => !answers.some(a => a.questionId === q.questionId))
            const remaining = chapterQuestions.filter(q => !answers.some(a => a.questionId === q.questionId)).length
            if (!current) {
                const grade = quizGrade(chapterQuestions.map(q => q.questionId), answers)
                quizView = <>
                <div className="card-frame">
                    <h1 className="section">Quiz complete</h1>
                    </div>
                    <div className="section">
                    <p>You got {grade.passed} out of {grade.total}. Score: {Math.round(grade.average)}%</p>
                    <Link className="back-link" to={`/courses/${chapterId}`}>Back to Chapter</Link>
                    </div>
                </>
            }
            else {
                quizView = <>
                    <Link className="back-link" to={`/courses/${chapterId}`}>Back to Chapter</Link>
                    <div className="card-frame">
                    <h1 className="section">Question {current.number} of {chapterQuestions.length}</h1>
                    </div>
                    <QuizPlayer question={current} key={current.questionId} onAnswered={a => setPending(a)} answered={pending !== null} />
                    {pending && (<div className="section">
                        <p>{pending.passed ? "Correct!" : "Not quite."} Score: {Math.round(pending.score)}</p>
                        <button onClick={() => { setAnswers(prev => prev ? [...prev, pending] : prev); setPending(null) }}>{remaining === 1 ? "See results" : "Next question"}</button>
                    </div>)}
                </>
            }
        }
    }

    return <div className="page">
        <div className="lesson-page">{quizView}</div></div>
}

function QuizPlayer({ question, onAnswered, answered }: { question: QuizQuestionRecord, onAnswered: (answer: QuizAnswerRecord) => void, answered: boolean }) {
    const [patch, setPatch] = useState(() => lessonStartPatch(question))
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const setParameter = <K extends keyof Patch>(key: K, value: Patch[K]) => {
        const next = { ...patch, [key]: value }
        setPatch(next)
    }

    async function handleSubmit() {
        setError(null)
        setSaving(true)
        try {
            const res = await apiFetch("/quiz-answers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ questionId: question.questionId, patch })
            })
            if (!res.ok) {
                setError(res.status === 409 ? "Already answered" : "Couldn't save, try again")
                return
            }
            const score: ScoreResult = await res.json()
            onAnswered({ questionId: question.questionId, score: score.overall, passed: score.passed })

        }
        catch { setError("Couldn't reach the server, check your connection and try again.") }
        finally { setSaving(false) }
    }

    return <>
        <div className="lesson-actions">
            <button onClick={(() => playPatch(question.targetPatch))}>Play target patch</button>
            <button onClick={(() => playPatch(patch))}>Play my patch</button>
            <button onClick={handleSubmit} disabled={saving || answered}>
                {saving ? "Saving..." : "Submit"}</button>
        </div>

        {error && <p className="error">{error}</p>}
        <div className="synth-body">
        <div className="panel">
            <SynthPanel patch={patch} onChange={setParameter} unlocked={answered ? [] : question.unlockedParameters} />
        </div>
        </div>
    </>
}