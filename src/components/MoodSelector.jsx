import { MOODS } from '../utils/storage'

export default function MoodSelector({ value, onChange, compact = false }) {
  return (
    <div
      className={`grid grid-cols-2 gap-3 sm:grid-cols-5 ${compact ? '' : ''}`}
      role="radiogroup"
      aria-label="How are you feeling today"
    >
      {MOODS.map((mood) => {
        const selected = value === mood.id
        return (
          <button
            key={mood.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(mood.id)}
            className={`rounded-3xl border px-3 py-4 text-center transition duration-200 ${
              selected
                ? 'scale-[1.03] border-violet-400 bg-white shadow-lg shadow-violet-200/70 ring-2 ring-violet-400'
                : 'border-white/80 bg-white/70 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md'
            }`}
          >
            <span className="block text-2xl" aria-hidden="true">
              {mood.emoji}
            </span>
            <span className="mt-1 block text-sm font-semibold text-violet-950">{mood.label}</span>
          </button>
        )
      })}
    </div>
  )
}
