import { useMemo, useState } from 'react'
import { Trash2 } from 'lucide-react'
import MoodSelector from '../components/MoodSelector'
import { getJournalEntries, getMood, getMoodMeta, saveJournalEntries } from '../utils/storage'

const PROMPTS = [
  'What feels heavy right now?',
  'What went better than expected today?',
  'What is one thing I can control?',
  'What do I need more of this week?',
  'What would I say to a friend feeling this way?',
]

function formatStamp(value) {
  return new Date(value).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export default function Journal() {
  const [entries, setEntries] = useState(() => getJournalEntries())
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [mood, setMood] = useState(() => getMood() || 'okay')
  const [saved, setSaved] = useState(false)

  const recent = useMemo(
    () => [...entries].sort((a, b) => b.createdAt - a.createdAt),
    [entries],
  )

  const save = (event) => {
    event.preventDefault()
    if (!body.trim()) return
    const entry = {
      id: `${Date.now()}`,
      title: title.trim() || 'Untitled reflection',
      body: body.trim(),
      mood,
      createdAt: Date.now(),
    }
    const next = [entry, ...entries]
    setEntries(next)
    saveJournalEntries(next)
    setTitle('')
    setBody('')
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const remove = (id) => {
    const next = entries.filter((entry) => entry.id !== id)
    setEntries(next)
    saveJournalEntries(next)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <h1 className="text-3xl font-extrabold text-violet-950 sm:text-4xl">
          A private space for your thoughts
        </h1>
        <p className="mt-2 text-violet-800/75">Your entries stay in this browser.</p>
      </header>

      <form
        onSubmit={save}
        className="mt-8 rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-lg"
      >
        <div className="mb-4">
          <p className="mb-2 text-sm font-semibold text-violet-900">Quick journal prompts</p>
          <div className="flex flex-wrap gap-2">
            {PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setBody(prompt + '\n\n')}
                className="rounded-full bg-violet-50 px-3 py-1.5 text-left text-xs font-medium text-violet-800 hover:bg-violet-100"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-sm font-semibold text-violet-900">
          Optional title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="A few words for this moment"
            className="mt-2 w-full rounded-2xl border border-violet-100 px-4 py-3 text-sm font-normal outline-none focus:border-violet-400"
          />
        </label>

        <label className="mt-4 block text-sm font-semibold text-violet-900">
          Reflection
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={7}
            placeholder="What's on your mind right now?"
            className="mt-2 w-full rounded-2xl border border-violet-100 px-4 py-3 text-sm font-normal outline-none focus:border-violet-400"
          />
        </label>

        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold text-violet-900">Mood</p>
          <MoodSelector value={mood} onChange={setMood} />
        </div>

        <button
          type="submit"
          className="mt-6 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Save entry
        </button>
        {saved && <span className="ml-3 text-sm font-medium text-teal-700">Saved privately.</span>}
      </form>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-violet-950">Recent reflections</h2>
        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-violet-800/70">
            Nothing here yet. When you are ready, even two sentences are enough.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {recent.map((entry) => {
              const moodMeta = getMoodMeta(entry.mood)
              return (
                <article
                  key={entry.id}
                  className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-violet-950">{entry.title}</h3>
                      <p className="mt-1 text-xs text-violet-600">
                        {formatStamp(entry.createdAt)}
                        {moodMeta ? ` • ${moodMeta.emoji} ${moodMeta.label}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(entry.id)}
                      className="grid h-9 w-9 place-items-center rounded-full text-violet-400 hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Delete ${entry.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-violet-800/80">
                    {entry.body}
                  </p>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
