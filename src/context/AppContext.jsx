import { createContext, useContext, useMemo, useState } from 'react'
import {
  getMood,
  getProfile,
  getStreak,
  getStress,
  getWellnessScore,
  setMood as persistMood,
} from '../utils/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [mood, setMoodState] = useState(() => getMood())
  const [profile, setProfile] = useState(() => getProfile())
  const [breathingOpen, setBreathingOpen] = useState(false)
  const [groundingOpen, setGroundingOpen] = useState(false)
  const [streak, setStreak] = useState(() => getStreak())

  const selectMood = (moodId) => {
    persistMood(moodId)
    setMoodState(moodId)
    setStreak(getStreak())
  }

  const value = useMemo(
    () => ({
      mood,
      selectMood,
      stress: mood ? getStress() : 'Not checked in',
      score: getWellnessScore(mood),
      streak,
      profile,
      setProfile,
      breathingOpen,
      setBreathingOpen,
      groundingOpen,
      setGroundingOpen,
    }),
    [mood, streak, profile, breathingOpen, groundingOpen],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
