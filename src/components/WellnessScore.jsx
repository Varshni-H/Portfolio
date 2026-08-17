import { getMoodMeta } from '../utils/storage'

export default function WellnessScore({ mood, score, stress, streak }) {
  const moodMeta = getMoodMeta(mood)
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-xl shadow-violet-200/40">
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-violet-300/50 to-teal-200/40" />
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-500">
        Today&apos;s Check-in
      </p>
      <div className="mt-5 flex items-center gap-6">
        <div className="relative grid h-36 w-36 place-items-center">
          <svg className="h-36 w-36 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
            <circle cx="64" cy="64" r="54" fill="none" stroke="#ede9fe" strokeWidth="10" />
            <circle
              cx="64"
              cy="64"
              r="54"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700"
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#2dd4bf" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute text-center">
            <p className="text-3xl font-extrabold text-violet-950">{score}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-violet-500">
              Wellness score
            </p>
          </div>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-violet-500">Mood</dt>
            <dd className="font-semibold text-violet-950">
              {moodMeta ? `${moodMeta.emoji} ${moodMeta.label}` : 'Not checked in'}
            </dd>
          </div>
          <div>
            <dt className="text-violet-500">Stress</dt>
            <dd className="font-semibold text-violet-950">{stress}</dd>
          </div>
          <div>
            <dt className="text-violet-500">Self-care streak</dt>
            <dd className="font-semibold text-violet-950">{streak} days</dd>
          </div>
        </dl>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-violet-800/70">
        Your score is only a wellbeing reflection, not a medical assessment.
      </p>
    </article>
  )
}
