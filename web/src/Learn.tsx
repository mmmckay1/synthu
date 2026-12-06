/**
 * Learn home, chapter pagesand which lessons to show; enforces the lesson locks.
 * @module learn
 */
import { apiJson } from './api.ts'
import { Lesson } from './Lesson.tsx'
import { useEffect, useState } from 'react'
import { useSession } from './useSession.ts'
import type { ChapterRecord, LessonRecord } from '@synthu/shared'
import { useParams, Link } from 'react-router'

function isUnlocked(lessons: LessonRecord[], completed: number[], lesson: LessonRecord) {
  const prev = lessons[lessons.indexOf(lesson) - 1]
  return !prev || completed.includes(prev.lessonId)
}

export function Learn() {
  const { lessonId, chapterId } = useParams()
  const session = useSession()
  const [lessons, setLessons] = useState<LessonRecord[] | null>(null)
  const [chapters, setChapters] = useState<ChapterRecord[] | null>(null)
  const [completed, setCompleted] = useState<number[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (session) {
      Promise.all([
        apiJson<LessonRecord[]>("/lessons"),
        apiJson<ChapterRecord[]>("/chapters"),
        apiJson<number[]>("/completed")
      ]).then(([l, c, done]) => {
        setLessons(l)
        setChapters(c)
        setCompleted(done)
      }).catch(() => setError("Could not load the lessons. Please reload the page."))

    }
  }, [session])

  let lessonView

  if (session === undefined) {
    lessonView = <p>Loading...</p>
  }

  else if (!session) {
    lessonView = <p><Link to="/profile">Log in</Link> to take lessons</p>
  }
  else if (error) {
    lessonView = <p className="error">{error}</p>
  }
  else if (!lessons || !chapters || !completed) {
    lessonView = <p>Loading lessons....</p>
  }
  else if (!chapterId) {
    lessonView = (<div className='about'>
      <div className="card-frame">
        <h1 className="section">Learn</h1>
      </div>
      <div className='learn-home'>
        < div className='section intro'>
          <h2>Introduction to Synthesis</h2>
          <p>Synthesizers have been a mainstay in the music industry since the 1980s. They can both seemingly recreate
            any instrument timbre and create sounds beyond our wildest dreams. Due to that versatility, many musicians gravitate
            towards using a synth at least once in their career. Although the multitude of knobs and buttons can be overwhelming
            at first, subtractive synthesis can be easily understood by breaking the idea down into smaller concepts.
            <br />
            <br />
            Subtractive synthesis is the most common form of synthesis, and it is the basis of most hardware and software
            synthesizers, SynthDude included. The sound originates from the oscillators. An oscillator is simply an electrical
            current vibrating at a specific frequency (the note your ears hear). Most synths have one or two oscillators, while more
            is possible.
            <br />
            <br />
            The rest of subtractive synthesis entails running the soundwave through a series of modules that do different things that shape
            the original wave. Filters subtract specific frequencies from the waveform and only allow certain frequencies
            to pass through. The ADSR, or envelope, changes the length, the attack, and other aspects of the sound. There are many more
            modules common to synths, but for now SynthU will only cover waveforms and filters.
          </p>
        </div>
        <div className="learn-side">
        <div className="section instructions">
          <h2>Chapters</h2>
          <ol>
            {chapters.map(c => (
              <li key={c.chapterId}>
                <Link to={`/courses/${c.chapterId}`}>{c.title}</Link>
              </li>
            ))}
          </ol>
          </div>
          <div className="section instructions">
          <h2>Instructions</h2>
          <p>Select a chapter above to learn about that specific topic. Each chapter contains lessons with the following format:
            Read the introductory material. Then, click the Play Target button. Then click the Play my patch button, and note
            the difference between the two sounds. Change the unlocked parameter (knob or dropdown list)
            on the synth to try to match your patch to the target patch.
            <br />
            <br />
            When you feel you are close, click submit.
            If you are within the allowed range, you have passed and may move on to the next lesson. If you are not close enough,
            you have unlimited attempts to reach the target. If you are not quite grasping the concept, after 4 attempts you can
            select the give up button, which tells you the answer and allows you to move on. After finishing all lessons in a given
            chapter, you can take the associated quiz. Quizzes work similarly to the lessons, but you are only allowed 1 attempt.

          </p>
        </div>
        </div>
      </div>
    </div>)
  }
  else if (!lessonId) {
    const chapter = chapters.find(c => c.chapterId === Number(chapterId))
    const chapterLessons = lessons.filter(l => l.chapterId === Number(chapterId))
    const quizUnlocked = chapterLessons.every(l => completed.includes(l.lessonId))

    lessonView = chapter ?
      (<>
        <Link className="back-link" to="/courses">Back to Learning Home</Link>
        <div className='section'>
          <h2>{chapter.title}</h2>
          <p>{chapter.introText}</p>
          <ol>
            {chapterLessons.map(l => (
              <li key={l.lessonId}>
                {isUnlocked(lessons, completed, l) ? <Link to={`/courses/${chapter.chapterId}/${l.lessonId}`}>{l.title}</Link> : <span className='locked'>{l.title}</span>}
                {completed.includes(l.lessonId) && " ✓"}
              </li>
            ))}
          </ol>
          <p>{quizUnlocked ? <Link to={`/courses/${chapter.chapterId}/quiz`}>Chapter Quiz</Link> : <span className='locked'>Chapter Quiz</span>}</p>
        </div>
      </>
      )
      : <p>Chapter not found</p>
  }
  else {
    const index = lessons.findIndex(l => l.lessonId === Number(lessonId))
    const found = lessons[index]
    const next = lessons[index + 1]
    const nextLessonId = found && next && (next.chapterId === found.chapterId) ? next.lessonId : null
    if (!found) {
      lessonView = <p>Lesson not found</p>
    }
    else if (!isUnlocked(lessons, completed, found)) {
      lessonView = <p>Finish the previous lesson first!</p>
    }
    else {
      lessonView = <Lesson lesson={found} key={found.lessonId} nextLessonId={nextLessonId} chapterTitle={chapters.find(c => c.chapterId === found.chapterId)?.title ?? ""} onComplete={() => setCompleted(c => c ? [...c, found.lessonId] : c)} alreadyCompleted={completed.includes(found.lessonId)} />
    }
  }

  return <div className='page'>
    {lessonView}
  </div>
}