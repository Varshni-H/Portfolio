import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

const STEPS = [
  { minute: 1, title: 'Breathe', detail: 'Slow inhales and longer exhales. Let your shoulders drop.' },
  { minute: 2, title: 'Drink water', detail: 'Take a few sips and look away from the screen.' },
  { minute: 3, title: 'Stretch', detail: 'Roll your neck, open your chest, unclench your jaw.' },
  { minute: 4, title: 'Write your next task', detail: 'One sentence is enough: what happens after this reset.' },
  { minute: 5, title: 'Start gently', detail: 'Begin the smallest possible version of that task.' },
]

const TOTAL = 5 * 60

export default function ResetTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)
  const stepIndex = Math.min(Math.floor(seconds / 60), STEPS.length - 1)
  const step = STEPS[stepIndex]

  useEffect(() => {
    if (!running) return undefined
    intervalRef.current = setInterval(() => {
      setSeconds((value) => {
        if (value + 1 >= TOTAL) {
          setRunning(false)
          return TOTAL
        }
        return value + 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running])

  const remainingInMinute = 60 - (seconds % 60)

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg">
      <h3 className="text-xl font-bold text-violet-950">5-minute reset</h3>
      <p className="mt-1 text-sm text-violet-800/70">A gentle sequence for when your mind feels crowded.</p>

      <div className="mt-5 rounded-3xl bg-gradient-to-br from-violet-50 to-teal-50 p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
          Minute {step.minute}
        </p>
        <p className="mt-1 text-2xl font-extrabold text-violet-950">{step.title}</p>
        <p className="mt-1 text-sm text-violet-800/75">{step.detail}</p>
        <p className="mt-4 text-sm font-semibold text-teal-700">
          {seconds >= TOTAL
            ? 'Reset complete'
            : running
              ? `${remainingInMinute}s left in this minute`
              : 'Ready when you are'}
        </p>
      </div>

      <ol className="mt-4 space-y-2 text-sm">
        {STEPS.map((item, index) => (
          <li
            key={item.title}
            className={`rounded-2xl px-3 py-2 ${
              index === stepIndex ? 'bg-violet-100 font-semibold text-violet-950' : 'text-violet-800/70'
            }`}
          >
            Minute {item.minute}: {item.title}
          </li>
        ))}
      </ol>

      <div className="mt-5 flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false)
            setSeconds(0)
          }}
          className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-5 py-2.5 text-sm font-semibold text-violet-800"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
    </div>
  )
}
