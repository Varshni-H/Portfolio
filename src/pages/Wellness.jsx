import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import BreathingExercise from '../components/BreathingExercise'
import GroundingExercise from '../components/GroundingExercise'
import ResetTimer from '../components/ResetTimer'
import StudyReset from '../components/StudyReset'

export default function Wellness() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const node = document.querySelector(location.hash)
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location.hash])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-violet-950 sm:text-4xl">Your Wellness Toolkit</h1>
        <p className="mt-2 text-violet-800/75">
          Simple exercises for moments when your mind feels busy.
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <BreathingExercise />
        <div id="grounding">
          <GroundingExercise />
        </div>
        <ResetTimer />
        <div id="study">
          <StudyReset />
        </div>
      </div>
    </div>
  )
}
