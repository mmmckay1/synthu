import { useParams } from "react-router";
import { useSession } from "./useSession";
import { useState, useEffect } from "react";
import { type QuizQuestionRecord, type QuizAnswerRecord, type LessonRecord } from "@synthu/shared";
import { apiFetch } from "./api";
import { Link } from "react-router";

export function Quiz() {
    const { chapterId } = useParams()
    const session = useSession()

    const [lessons, setLessons] = useState<LessonRecord[] | null>(null)
    const [completed, setCompleted] = useState<number[] | null>(null)
    const [questions, setQuestions] = useState<QuizQuestionRecord[] | null>(null)
    const [answers, setAnswers] = useState<QuizAnswerRecord[] | null>(null)

    useEffect(() => {
        if (session) {
            Promise.all([
                apiFetch("/lessons").then(r => r.json()),
                apiFetch("/completed").then(r => r.json()),
                apiFetch("/quiz-questions").then(r => r.json()),
                apiFetch("/quiz-answers").then(r => r.json())
            ]).then(([l, done, q, a]) => {
                setLessons(l)
                setCompleted(done)
                setQuestions(q)
                setAnswers(a)
            })

        }
    }, [session])

    let quizView

    if (session === undefined) {
        quizView = <p>Loading...</p>
    }

    else if (!session) {
        quizView = <p><Link to="/profile">Log in</Link> to take quizzes</p>
    }

    else if (!lessons || !completed || !questions || !answers) {
        quizView = <p>Loading quiz....</p>
    }

    else{
        const chapterLessons = lessons.filter(l => l.chapterId === Number(chapterId))
        const chapterQuestions = questions.filter(q => q.chapterId === Number(chapterId))
        const unlocked = chapterLessons.every(l => completed.includes(l.lessonId))

        if(!unlocked){
            quizView = <p>Finish all lessons in chapter!</p>
        }
        else {
            quizView = <h2>Question 1 of {chapterQuestions.length}  </h2>
        }
    }

    return <div className="page">{quizView}</div>
}