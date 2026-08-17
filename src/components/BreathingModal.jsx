import { X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BreathingExercise from './BreathingExercise'

export default function BreathingModal() {
  const { breathingOpen, setBreathingOpen } = useApp()

  if (!breathingOpen) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-violet-950/30 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-gradient-to-b from-white to-violet-50 p-2 shadow-2xl">
        <button
          type="button"
          onClick={() => setBreathingOpen(false)}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-violet-800 shadow"
          aria-label="Close breathing exercise"
        >
          <X size={18} />
        </button>
        <BreathingExercise onComplete={() => {}} />
      </div>
    </div>
  )
}
