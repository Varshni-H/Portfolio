import { useMemo, useState } from 'react'

const TIME_OPTIONS = [
  { id: '10', label: '10 min', minutes: 10 },
  { id: '25', label: '25 min', minutes: 25 },
  { id: '45', label: '45 min', minutes: 45 },
  { id: '60', label: '1 hour+', minutes: 60 },
]

function buildPlan(minutes) {
  if (minutes <= 10) {
    return [
      { minutes: 1, label: 'Settle and name the next tiny step' },
      { minutes: 7, label: 'Focused work on only that step' },
      { minutes: 2, label: 'Note what comes next, then pause' },
    ]
  }
  if (minutes <= 25) {
    return [
      { minutes: 2, label: 'Organize material' },
      { minutes: 18, label: 'Focused work' },
      { minutes: 5, label: 'Review and next step' },
    ]
  }
  if (minutes <= 45) {
    return [
      { minutes: 5, label: 'Clarify the outcome and gather notes' },
      { minutes: 30, label: 'Deep work on the hardest part' },
      { minutes: 10, label: 'Review, hydrate, and write the next action' },
    ]
  }
  return [
    { minutes: 8, label: 'Plan the block and remove distractions' },
    { minutes: 40, label: 'Focused work with one short stretch in the middle' },
    { minutes: 12, label: 'Review, capture leftovers, and close the loop' },
  ]
}

export default function StudyReset() {
  const [topic, setTopic] = useState('')
  const [timeId, setTimeId] = useState('25')
  const [generated, setGenerated] = useState(false)
  const option = TIME_OPTIONS.find((item) => item.id === timeId)
  const plan = useMemo(() => buildPlan(option.minutes), [option.minutes])

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg">
      <h3 className="text-xl font-bold text-violet-950">Overwhelmed by studying?</h3>
      <p className="mt-1 text-sm text-violet-800/70">
        Name the work and the time you actually have. MindMate will sketch a simple plan.
      </p>

      <label className="mt-4 block text-sm font-semibold text-violet-900">
        What are you working on?
        <input
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Statistics assignment, lecture notes, lab report..."
          className="mt-2 w-full rounded-2xl border border-violet-100 bg-violet-50/50 px-4 py-3 text-sm font-normal outline-none focus:border-violet-400"
        />
      </label>

      <fieldset className="mt-4">
        <legend className="text-sm font-semibold text-violet-900">How much time do you have?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TIME_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTimeId(item.id)}
              className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${
                timeId === item.id
                  ? 'border-violet-400 bg-violet-600 text-white'
                  : 'border-violet-100 bg-white text-violet-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={() => setGenerated(true)}
        className="mt-5 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Generate a simple plan
      </button>

      {generated && (
        <div className="mt-5 rounded-3xl bg-gradient-to-br from-indigo-50 to-teal-50 p-5">
          <p className="text-sm font-semibold text-violet-900">
            {option.label} plan{topic ? ` for “${topic.trim() || 'this task'}”` : ''}
          </p>
          <ol className="mt-3 space-y-2">
            {plan.map((item) => (
              <li key={item.label} className="rounded-2xl bg-white/80 px-4 py-3 text-sm">
                <span className="font-bold text-violet-700">{item.minutes} min</span>
                <span className="text-violet-900"> — {item.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-violet-700/70">
            Protect the break at the end. Stopping on purpose is part of the plan.
          </p>
        </div>
      )}
    </div>
  )
}
