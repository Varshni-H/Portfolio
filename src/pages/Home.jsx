import { useNavigate } from 'react-router-dom'
import { BookOpen, MessageCircle, Trees, Wind } from 'lucide-react'
import MoodSelector from '../components/MoodSelector'
import WellnessScore from '../components/WellnessScore'
import QuickActionCard from '../components/QuickActionCard'
import { useApp } from '../context/AppContext'
import { getMoodMeta } from '../utils/storage'

const SUGGESTIONS = {
  great: [
    { title: 'Protect the good', text: 'Write down one thing that helped today so you can find it again later.' },
    { title: 'Move', text: 'Take a five-minute walk or gently stretch while the energy is here.' },
    { title: 'Share the lift', text: 'Send one encouraging message to a classmate who might need it.' },
    { title: 'Reset your focus', text: 'Try 25 minutes of focused work followed by a five-minute break.' },
  ],
  good: [
    { title: 'Hydrate', text: 'Drink a glass of water and step away from your screen for two minutes.' },
    { title: 'Move', text: 'Take a five-minute walk or gently stretch.' },
    { title: 'Reset your focus', text: 'Try 25 minutes of focused work followed by a five-minute break.' },
    { title: 'Reach out', text: 'Send one message to someone you trust.' },
  ],
  okay: [
    { title: 'Hydrate', text: 'Drink a glass of water and step away from your screen for two minutes.' },
    { title: 'Lighten the load', text: 'Choose one task you can finish in ten minutes and start there.' },
    { title: 'Reset your focus', text: 'Try 25 minutes of focused work followed by a five-minute break.' },
    { title: 'Reach out', text: 'Send one message to someone you trust.' },
  ],
  low: [
    { title: 'Soft landing', text: 'Open a window or sit near daylight for two minutes before the next task.' },
    { title: 'Hydrate', text: 'Drink a glass of water and step away from your screen for two minutes.' },
    { title: 'Tiny win', text: 'Do one small, kind task for yourself — tidy a corner or change into comfortable clothes.' },
    { title: 'Reach out', text: 'Send one message to someone you trust.' },
  ],
  overwhelmed: [
    { title: 'Shrink the next step', text: 'Write the next five minutes only — not the whole assignment.' },
    { title: 'Breathe first', text: 'Take three slow breaths before you open another tab.' },
    { title: 'Hydrate', text: 'Drink a glass of water and step away from your screen for two minutes.' },
    { title: 'Reach out', text: 'Tell someone you trust that today feels like a lot.' },
  ],
}

const WEEK = [
  { day: 'Mon', value: 68 },
  { day: 'Tue', value: 74 },
  { day: 'Wed', value: 61 },
  { day: 'Thu', value: 80 },
  { day: 'Fri', value: 72 },
  { day: 'Sat', value: 86 },
  { day: 'Sun', value: 78 },
]

const MOOD_MESSAGES = {
  great: 'Glad you are feeling great. Let’s keep the day spacious and kind.',
  good: 'A good day is worth noticing. Small care still helps it last.',
  okay: 'Okay is a valid place to start. Let’s keep the next step light.',
  low: 'Thanks for checking in while things feel low. You do not have to do this alone.',
  overwhelmed: 'It sounds like a lot is landing at once. We can slow the next minute down.',
}

export default function Home() {
  const { mood, selectMood, score, stress, streak, profile, setBreathingOpen } = useApp()
  const navigate = useNavigate()
  const moodMeta = getMoodMeta(mood)
  const suggestions = SUGGESTIONS[mood] || SUGGESTIONS.good
  const greeting = profile.name ? `Hi ${profile.name}.` : 'Hi there.'

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="fade-up rounded-[2rem] border border-white/70 bg-white/55 p-6 shadow-xl shadow-violet-100/50 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-500">
            Your wellbeing matters
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-violet-950 sm:text-5xl">
            How are you feeling today?
          </h1>
          <p className="mt-3 max-w-xl text-base text-violet-800/75">
            {greeting} Take a moment to check in with yourself. MindMate helps you understand how
            you&apos;re feeling and suggests small steps that may help.
          </p>
          <div className="mt-6">
            <MoodSelector value={mood} onChange={selectMood} />
          </div>
          {moodMeta && (
            <p className="mt-4 rounded-2xl bg-violet-50 px-4 py-3 text-sm text-violet-800">
              {MOOD_MESSAGES[mood]}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/companion')}
              className="rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-300/50 hover:bg-violet-700"
            >
              Talk to MindMate
            </button>
            <button
              type="button"
              onClick={() => setBreathingOpen(true)}
              className="rounded-full border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-800 hover:bg-violet-50"
            >
              Quick 1-minute reset
            </button>
          </div>
        </div>
        <WellnessScore mood={mood} score={score} stress={stress} streak={streak} />
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-violet-950">Quick actions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <QuickActionCard
            icon={Wind}
            title="Breathe"
            description="1-minute guided breathing"
            gradient="from-violet-500 to-indigo-400"
            onClick={() => setBreathingOpen(true)}
          />
          <QuickActionCard
            icon={Trees}
            title="Ground Yourself"
            description="5-4-3-2-1 sensory exercise"
            gradient="from-teal-500 to-emerald-400"
            onClick={() => navigate('/wellness#grounding')}
          />
          <QuickActionCard
            icon={BookOpen}
            title="Clear Your Mind"
            description="Quick brain-dump journal"
            gradient="from-orange-300 to-rose-300"
            onClick={() => navigate('/journal')}
          />
          <QuickActionCard
            icon={MessageCircle}
            title="Talk It Out"
            description="Chat with MindMate"
            gradient="from-sky-400 to-indigo-400"
            onClick={() => navigate('/companion')}
          />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-violet-950">Small steps for today</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {suggestions.map((item, index) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-sm"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3 className="font-bold text-violet-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-violet-800/75">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-lg sm:p-8">
        <h2 className="text-xl font-bold text-violet-950">Your wellbeing this week</h2>
        <p className="mt-1 text-sm text-violet-800/70">A gentle look at check-in energy across the week.</p>
        <div className="mt-6 flex h-44 items-end gap-3">
          {WEEK.map((item) => (
            <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-36 w-full items-end rounded-2xl bg-violet-50 px-1">
                <div
                  className="w-full rounded-2xl bg-gradient-to-t from-indigo-400 to-teal-300"
                  style={{ height: `${item.value}%` }}
                  title={`${item.day}: ${item.value}`}
                />
              </div>
              <span className="text-xs font-semibold text-violet-700">{item.day}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-900">
          You seem to feel better on days when you take short breaks. Keep protecting those small
          moments.
        </p>
      </section>

      <p className="mt-10 text-center text-xs text-violet-700/70">
        MindMate provides general wellbeing support and is not a substitute for professional mental
        health care.
      </p>
    </div>
  )
}
