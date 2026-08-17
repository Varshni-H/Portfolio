import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

const PHASES = [
  { name: 'Inhale', seconds: 4, scale: 1.42 },
  { name: 'Hold', seconds: 4, scale: 1.42 },
  { name: 'Exhale', seconds: 6, scale: 1 },
]

const TOTAL_SECONDS = 60

export default function BreathingExercise({ onComplete }) {
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [phaseLeft, setPhaseLeft] = useState(PHASES[0].seconds)
  const [scale, setScale] = useState(1)
  const intervalRef = useRef(null)

  const phase = PHASES[phaseIndex]
  const remaining = Math.max(TOTAL_SECONDS - elapsed, 0)

  useEffect(() => {
    if (!running) return undefined

    intervalRef.current = setInterval(() => {
      setElapsed((value) => value + 1)
      setPhaseLeft((value) => value - 1)
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [running])

  useEffect(() => {
    if (elapsed >= TOTAL_SECONDS && running) {
      setRunning(false)
      onComplete?.()
    }
  }, [elapsed, running, onComplete])

  useEffect(() => {
    if (phaseLeft > 0) return
    setPhaseIndex((index) => {
      const next = (index + 1) % PHASES.length
      setPhaseLeft(PHASES[next].seconds)
      setScale(PHASES[next].scale)
      return next
    })
  }, [phaseLeft])

  const start = () => {
    if (elapsed >= TOTAL_SECONDS) reset()
    setScale(PHASES[phaseIndex].scale)
    setRunning(true)
  }

  const pause = () => setRunning(false)

  const reset = () => {
    setRunning(false)
    setElapsed(0)
    setPhaseIndex(0)
    setPhaseLeft(PHASES[0].seconds)
    setScale(1)
  }

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-100/60">
      <h3 className="text-xl font-bold text-violet-950">1-minute guided breathing</h3>
      <p className="mt-1 text-sm text-violet-800/70">
        Follow the circle. There is nothing else you need to do right now.
      </p>

      <div className="relative mx-auto mt-8 grid h-64 w-64 place-items-center">
        <div className="absolute h-56 w-56 rounded-full bg-violet-100/70" />
        <div
          className="breathe-circle relative z-10 grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-teal-400 text-white shadow-xl shadow-violet-300/50"
          style={{
            transform: `scale(${scale})`,
            transitionDuration: running ? `${phase.seconds}s` : '0.4s',
            transitionTimingFunction: phase.name === 'Hold' ? 'linear' : 'ease-in-out',
          }}
        >
          <div>
            <p className="text-lg font-bold">{phase.name}</p>
            <p className="text-sm opacity-90">{phaseLeft}s</p>
          </div>
        </div>
      </div>

      <p className="mt-2 text-sm font-semibold text-violet-700">
        {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')} remaining
      </p>
      {elapsed >= TOTAL_SECONDS && (
        <p className="mt-2 text-sm text-teal-700">Nice work. You gave yourself a full minute.</p>
      )}

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {!running ? (
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <Play size={16} /> Start
          </button>
        ) : (
          <button
            type="button"
            onClick={pause}
            className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-5 py-2.5 text-sm font-semibold text-violet-800 hover:bg-violet-200"
          >
            <Pause size={16} /> Pause
          </button>
        )}
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-5 py-2.5 text-sm font-semibold text-violet-800 hover:bg-white"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
    </div>
  )
}
