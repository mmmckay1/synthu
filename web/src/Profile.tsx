import { AuthForm } from "./AuthForm";
import { useSession } from "./useSession";
import { supabase } from "./supabase";
import { useState, useEffect } from "react";
import { type LessonRecord, type ChapterRecord, type QuizAnswerRecord, type QuizQuestionRecord, quizGrade } from "@synthu/shared";
import { apiFetch } from "./api";

export function Profile() {
  const [lessons, setLessons] = useState<LessonRecord[] | null>(null)
  const [chapters, setChapters] = useState<ChapterRecord[] | null>(null)
  const [completed, setCompleted] = useState<number[] | null>(null)
  const [questions, setQuestions] = useState<QuizQuestionRecord[] | null>(null)
  const [answers, setAnswers] = useState<QuizAnswerRecord[] | null>(null)

  const session = useSession()

  useEffect(() => {
    if (session) {
      Promise.all([
        apiFetch("/lessons").then(r => r.json()),
        apiFetch("/chapters").then(r => r.json()),
        apiFetch("/completed").then(r => r.json()),
        apiFetch("/quiz-questions").then(r => r.json()),
        apiFetch("/quiz-answers").then(r => r.json())
      ]).then(([l, c, done, q, a]) => {
        setLessons(l)
        setChapters(c)
        setCompleted(done)
        setQuestions(q)
        setAnswers(a)
      })

    }
  }, [session])

  return (
    <div className="page">

      {session === null && (
        <div className="section">
          <AuthForm />
        </div>)}
      {session && (
        <div className="section">
          <h1>Profile</h1>
          <p>{session.user.email}</p>
          {lessons && chapters && completed && questions && answers && (<>
            <h2>Progress</h2>
            <ul>
              {chapters.map(c => {
                const chapterLessons = lessons.filter(l => l.chapterId === c.chapterId)
                const done = chapterLessons.filter(l => completed.includes(l.lessonId)).length
                const ids = questions.filter(q => q.chapterId === c.chapterId).map(q => q.questionId)
                const grade = quizGrade(ids, answers)
                const taken = answers.some(a => ids.includes(a.questionId))
                return (
                  <li key={c.chapterId}>{c.title}: {done} / {chapterLessons.length} lessons. { taken ? `Quiz ${grade.passed} / ${grade.total} passed, average: ${Math.round(grade.average)}` : "Quiz not taken"}</li>
                )
              })}
            </ul>
          </>)}
          <button onClick={() => void supabase.auth.signOut()}>Log out</button>
        </div>)}

    </div>
  )

}