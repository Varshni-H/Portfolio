import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STEPS = [
  { count: 5, sense: 'see', prompt: 'Name 5 things you can see.', placeholder: 'A window, my notebook, a lamp...' },
  { count: 4, sense: 'touch', prompt: 'Name 4 things you can touch.', placeholder: 'My hoodie, the desk, a mug...' },
  { count: 3, sense: 'hear', prompt: 'Name 3 things you can hear.', placeholder: 'A fan, distant voices, keyboard...' },
  { count: 2, sense: 'smell', prompt: 'Name 2 things you can smell.', placeholder: 'Coffee, fresh air...' },
  { count: 1, sense: 'taste', prompt: 'Name 1 thing you can taste.', placeholder: 'Mint, water, leftover tea...' },
]

export default function GroundingExercise({ onClose }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(['', '', '', '', ''])
  const [done, setDone] = useState(false)
  const navigate = useNavigate()
  const current = STEPS[step]

  const next = () => {
    if (step === STEPS.length - 1) {
      setDone(true)
      return
    }
    setStep((value) => value + 1)
  }

  const reset = () => {
    setStep(0)
    setAnswers(['', '', '', '', ''])
    setDone(false)
  }

  if (done) {
    return (
      <div className="rounded-[2rem] border border-teal-100 bg-white/80 p-6 shadow-lg">
        <p className="text-lg font-bold text-violet-950">
          You&apos;ve brought your attention back to the present moment. Take one slow breath before
          moving on.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Repeat exercise
          </button>
          <button
            type="button"
            onClick={() => (onClose ? onClose() : navigate('/companion'))}
            className="rounded-full border border-violet-200 px-4 py-2 text-sm font-semibold text-violet-800"
          >
            Continue
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
        Step {step + 1} of 5
      </p>
      <h3 className="mt-2 text-xl font-bold text-violet-950">{current.prompt}</h3>
      <label className="mt-4 block">
        <span className="sr-only">{current.prompt}</span>
        <textarea
          value={answers[step]}
          onChange={(event) => {
            const nextAnswers = [...answers]
            nextAnswers[step] = event.target.value
            setAnswers(nextAnswers)
          }}
          rows={4}
          placeholder={current.placeholder}
          className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-4 py-3 text-sm outline-none focus:border-violet-400"
        />
      </label>
      <button
        type="button"
        onClick={next}
        className="mt-4 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
      >
        {step === STEPS.length - 1 ? 'Finish' : 'Next'}
      </button>
    </div>
  )
}
