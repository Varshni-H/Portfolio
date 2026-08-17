import { useState } from 'react'
import { X } from 'lucide-react'
import { isOnboarded, saveProfile, skipOnboarding } from '../utils/storage'
import { useApp } from '../context/AppContext'

const FOCUS_OPTIONS = ['Stress', 'Studies', 'Focus', 'Sleep', 'Confidence', 'Just checking in']

export default function Onboarding() {
  const { setProfile } = useApp()
  const [visible, setVisible] = useState(() => !isOnboarded())
  const [name, setName] = useState('')
  const [focus, setFocus] = useState('')

  if (!visible) return null

  const finish = (skipped = false) => {
    if (skipped) {
      skipOnboarding()
    } else {
      const profile = { name: name.trim(), focus }
      saveProfile(profile)
      setProfile(profile)
    }
    setVisible(false)
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-violet-950/25 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500">Welcome to MindMate</p>
            <h2 className="mt-2 text-2xl font-extrabold text-violet-950">A calm space for student wellbeing.</h2>
          </div>
          <button
            type="button"
            onClick={() => finish(true)}
            className="grid h-8 w-8 place-items-center rounded-full text-violet-500"
            aria-label="Skip welcome"
          >
            <X size={18} />
          </button>
        </div>
        <label className="mt-5 block text-sm font-semibold text-violet-900">
          What should we call you?
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Optional first name"
            className="mt-2 w-full rounded-2xl border border-violet-100 px-4 py-3 text-sm font-normal outline-none focus:border-violet-400"
          />
        </label>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-violet-900">What would you most like help with?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {FOCUS_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFocus(option)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                  focus === option ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-800'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={() => finish(false)}
            className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Continue
          </button>
          <button
            type="button"
            onClick={() => finish(true)}
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-violet-600"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  )
}
