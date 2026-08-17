const KEYS = {
  mood: 'mindmate_mood',
  stress: 'mindmate_stress',
  messages: 'mindmate_messages',
  journal: 'mindmate_journal',
  profile: 'mindmate_profile',
  onboarded: 'mindmate_onboarded',
  streak: 'mindmate_streak',
  lastCheckIn: 'mindmate_last_checkin',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const MOODS = [
  { id: 'great', emoji: '😄', label: 'Great', score: 90, stress: 'Low' },
  { id: 'good', emoji: '🙂', label: 'Good', score: 80, stress: 'Low' },
  { id: 'okay', emoji: '😐', label: 'Okay', score: 70, stress: 'Moderate' },
  { id: 'low', emoji: '😟', label: 'Low', score: 55, stress: 'Moderate' },
  { id: 'overwhelmed', emoji: '😣', label: 'Overwhelmed', score: 40, stress: 'High' },
]

export function getMood() {
  return read(KEYS.mood, null)
}

export function setMood(moodId) {
  const mood = MOODS.find((item) => item.id === moodId) || null
  write(KEYS.mood, moodId)
  if (mood) write(KEYS.stress, mood.stress)
  updateStreak()
  return mood
}

export function getStress() {
  return read(KEYS.stress, 'Moderate')
}

export function getWellnessScore(moodId = getMood()) {
  const mood = MOODS.find((item) => item.id === moodId)
  return mood ? mood.score : 72
}

export function getStreak() {
  return read(KEYS.streak, 3)
}

function updateStreak() {
  const today = new Date().toDateString()
  const last = read(KEYS.lastCheckIn, null)
  let streak = read(KEYS.streak, 3)

  if (last === today) {
    write(KEYS.lastCheckIn, today)
    return streak
  }

  if (last) {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    if (last === yesterday.toDateString()) {
      streak += 1
    } else {
      streak = 1
    }
  } else {
    streak = Math.max(streak, 1)
  }

  write(KEYS.streak, streak)
  write(KEYS.lastCheckIn, today)
  return streak
}

export function getMessages() {
  return read(KEYS.messages, [])
}

export function saveMessages(messages) {
  write(KEYS.messages, messages)
}

export function clearMessages() {
  write(KEYS.messages, [])
}

const SAMPLE_JOURNAL = [
  {
    id: 'demo-1',
    title: 'After the lab report',
    body: 'I finished the draft even though it took longer than I hoped. Tomorrow I just need to add the citations — then I can actually rest.',
    mood: 'okay',
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
  },
  {
    id: 'demo-2',
    title: 'A quieter evening',
    body: 'Walked to the canteen instead of eating at my desk. It was only ten minutes, but I felt less tangled afterward.',
    mood: 'good',
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
  },
]

export function getJournalEntries() {
  return read(KEYS.journal, SAMPLE_JOURNAL)
}

export function saveJournalEntries(entries) {
  write(KEYS.journal, entries)
}

export function getProfile() {
  return read(KEYS.profile, { name: '', focus: '' })
}

export function saveProfile(profile) {
  write(KEYS.profile, profile)
  write(KEYS.onboarded, true)
}

export function isOnboarded() {
  return read(KEYS.onboarded, false)
}

export function skipOnboarding() {
  write(KEYS.onboarded, true)
}

export function getMoodMeta(moodId = getMood()) {
  return MOODS.find((item) => item.id === moodId) || null
}
