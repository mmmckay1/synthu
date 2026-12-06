/**
 * Log in or sign up, and each chapter's progress, attempts, and quiz grade.
 * @module profile
 */
import { AuthForm } from "./AuthForm";
import { useSession } from "./useSession";
import { supabase } from "./supabase";
import { useState, useEffect } from "react";
import { type LessonRecord, type ChapterRecord, type QuizAnswerRecord, type QuizQuestionRecord, quizGrade } from "@synthu/shared";
import { apiJson } from "./api";

export function Profile() {
  const [lessons, setLessons] = useState<LessonRecord[] | null>(null)
  const [chapters, setChapters] = useState<ChapterRecord[] | null>(null)
  const [completed, setCompleted] = useState<number[] | null>(null)
  const [questions, setQuestions] = useState<QuizQuestionRecord[] | null>(null)
  const [answers, setAnswers] = useState<QuizAnswerRecord[] | null>(null)
  const [attemptCounts, setAttemptCounts] = useState<{ lessonId: number, count: number }[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const session = useSession()

  useEffect(() => {
    if (session) {
      Promise.all([
        apiJson<LessonRecord[]>("/lessons"),
        apiJson<ChapterRecord[]>("/chapters"),
        apiJson<number[]>("/completed"),
        apiJson<QuizQuestionRecord[]>("/quiz-questions"),
        apiJson<QuizAnswerRecord[]>("/quiz-answers"),
        apiJson<{ lessonId: number, count: number }[]>("/attempt-counts")
      ]).then(([l, c, done, q, a, counts]) => {
        setLessons(l)
        setChapters(c)
        setCompleted(done)
        setQuestions(q)
        setAnswers(a)
        setAttemptCounts(counts)
      }).catch(() => setError("Could not load your progress. Please reload the page."))
    }
  }, [session])

  return (
    <div className="page">

      {session === null && (
        <div className="section">
          <AuthForm />
        </div>)}
      {session && (
        <div className="profile">
          {lessons && chapters && completed && questions && answers && attemptCounts && (<>
            <div className="card-frame">
              <h2 className="section">Progress</h2>
            </div>
            <ul className="progress-list">
              {chapters.map(c => {
                const chapterLessons = lessons.filter(l => l.chapterId === c.chapterId)
                const done = chapterLessons.filter(l => completed.includes(l.lessonId)).length
                const ids = questions.filter(q => q.chapterId === c.chapterId).map(q => q.questionId)
                const grade = quizGrade(ids, answers)
                const taken = answers.some(a => ids.includes(a.questionId))
                const attemptsTotal = attemptCounts.filter(a => chapterLessons.some(l => l.lessonId === a.lessonId)).reduce((sum, a) => sum + a.count, 0)
                return (<li className="card-frame" key={c.chapterId}>
                  <div className="section progress-item">
                    <h3>Chapter {c.number}: {c.title}</h3>
                    <div className="stat-row">
                      <div className="stat">
                        <span className="stat-value">{done} / {chapterLessons.length}</span>
                        <span className="stat-label">Lessons</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">{attemptsTotal}</span>
                        <span className="stat-label">Attempts</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">{taken ? `${grade.passed}/${grade.total} (${Math.round(grade.average)}%)` : "-"}</span>
                        <span className="stat-label">{taken ? "Quiz" : "Quiz not taken"}</span>
                      </div>
                    </div>
                  </div>
                </li>
                )
              })}
            </ul>
          </>)}
          <div className="card-frame">
            <div className="section account">
              <div>
                <p>Logged in as <strong>{session.user.email}</strong></p>
              </div>
              <button onClick={() => void supabase.auth.signOut()}>Log out</button>
            </div>
          </div>
          {error && <p className="error">{error}</p>}

        </div>
      )}</div>)
}
