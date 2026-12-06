/**
 * The page routes.
 * @module app
 */
import Freeplay  from './Freeplay.tsx'
import { Routes, Route } from 'react-router'
import { Header } from './Header.tsx'
import { About } from './About.tsx'
import { Learn } from './Learn.tsx'
import { Profile } from './Profile.tsx'
import { Quiz } from './Quiz.tsx'
import { Welcome } from './Welcome.tsx'

function App() {

  return (
    <>
    <Header />
      <Routes>
        <Route path="/" element={<Welcome />}/>
        <Route path="/synth" element= {<Freeplay/>} />
        <Route path="/courses" element={<Learn />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses/:chapterId" element={<Learn />} />
        <Route path="/courses/:chapterId/:lessonId" element={<Learn />}/>
        <Route path="/profile" element={<Profile />}/>
        <Route path="/courses/:chapterId/quiz" element={<Quiz />} />
      </Routes>
    </>
  )
}
export default App