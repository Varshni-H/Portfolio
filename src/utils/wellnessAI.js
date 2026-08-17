const SAFETY_PHRASES = [
  'suicide',
  'kill myself',
  'end my life',
  'want to die',
  'self harm',
  'self-harm',
  'hurt myself',
  "can't go on",
  'cannot go on',
  'no reason to live',
  'better off dead',
  'ending it all',
  'take my own life',
]

const CATEGORIES = [
  {
    id: 'anxiety',
    keywords: ['anxious', 'anxiety', 'panic', 'nervous', 'worried', 'worry', 'fear'],
  },
  {
    id: 'loneliness',
    keywords: ['lonely', 'alone', 'isolated', 'nobody', 'no one', 'left out'],
  },
  {
    id: 'anger',
    keywords: ['angry', 'annoyed', 'frustrated', 'irritated'],
  },
  {
    id: 'sleep',
    keywords: ['sleep', 'tired', 'insomnia', "can't sleep", 'cannot sleep', 'exhausted'],
  },
  {
    id: 'exams',
    keywords: ['exam', 'study', 'studying', 'marks', 'test', 'assignment', 'college', 'project'],
  },
  {
    id: 'stress',
    keywords: ['stress', 'stressed', 'pressure', 'too much', 'deadline', 'workload'],
  },
  {
    id: 'focus',
    keywords: ['focus', 'distracted', 'procrastinating', 'procrastination', 'concentrate'],
  },
  {
    id: 'low',
    keywords: ['sad', 'down', 'bad', 'cry', 'crying', 'empty', 'worthless'],
  },
]

export function detectSafety(text) {
  const lower = text.toLowerCase()
  return SAFETY_PHRASES.some((phrase) => lower.includes(phrase))
}

export function detectCategory(text) {
  const lower = text.toLowerCase()
  const scores = CATEGORIES.map((category) => ({
    id: category.id,
    score: category.keywords.reduce(
      (total, keyword) => total + (lower.includes(keyword) ? 1 : 0),
      0,
    ),
  })).filter((item) => item.score > 0)

  if (!scores.length) return 'default'
  scores.sort((a, b) => b.score - a.score)
  return scores[0].id
}

function makeResponse({ text, suggestions, actions = [], followUp }) {
  return { isSafety: false, text, suggestions, actions, followUp }
}

const RESPONSES = {
  stress: () =>
    makeResponse({
      text: "It sounds like you've got a lot competing for your attention right now. Let's make the next few minutes lighter.",
      suggestions: [
        'Write down everything on your mind.',
        'Pick only one thing that must happen next.',
        'Work on it for 10 focused minutes.',
        'Take three slow breaths before continuing.',
      ],
      actions: [{ type: 'breathing', label: 'Start breathing exercise' }],
      followUp: 'What feels like the heaviest piece of this right now?',
    }),
  exams: () =>
    makeResponse({
      text: "Exam season and study pressure can make everything feel urgent. You don't have to solve the whole semester in one sitting — a smaller next step is enough.",
      suggestions: [
        'Break the task into one tiny, visible chunk.',
        'Try a focused burst (like 25 minutes) and then a short break.',
        'Drink some water before you start the next block.',
        'Avoid all-night studying if you can — rest helps recall.',
        'Identify the next actionable task, not the whole assignment.',
      ],
      actions: [{ type: 'study', label: 'Create a 10-minute reset plan' }],
      followUp: 'Which class or task is taking up the most space in your mind?',
    }),
  anxiety: () =>
    makeResponse({
      text: "That sounds difficult. When worry speeds up, it can help to come back to what is happening around you right now — not to fix everything, just to give your mind a calmer place to land.",
      suggestions: [
        'Name 5 things you can see.',
        'Name 4 things you can touch.',
        'Name 3 things you can hear.',
        'Name 2 things you can smell.',
        'Name 1 thing you can taste.',
      ],
      actions: [{ type: 'grounding', label: 'Start grounding exercise' }],
      followUp: 'Would you like to try this together, slowly?',
    }),
  loneliness: () =>
    makeResponse({
      text: "Feeling left out or on your own can be really heavy, especially on campus. You deserve connection — even one small reach-out can shift the day.",
      suggestions: [
        'Send a short message to a trusted friend.',
        'Spend a little time in a shared college space, even without a plan.',
        'Reach out to a mentor, tutor, or counsellor if that feels safer.',
        'Join one group, club, or activity this week.',
        'Do one small social action today, like sitting near others while you work.',
      ],
      actions: [{ type: 'resources', label: 'View support resources' }],
      followUp: 'Is there one person who usually feels easier to contact?',
    }),
  anger: () =>
    makeResponse({
      text: "It makes sense that you'd feel frustrated. Before you respond or keep turning it over, a short pause can keep the next step from being harder than it needs to be.",
      suggestions: [
        'Pause for a moment before reacting.',
        'Move away from the trigger if you can.',
        'Take a few slower breaths.',
        'Write what you want to say before sending it.',
        'Use a bit of physical movement — a walk, stretch, or stairs.',
      ],
      actions: [{ type: 'breathing', label: 'Start breathing exercise' }],
      followUp: 'Do you want space to vent, or help finding a next step?',
    }),
  low: () =>
    makeResponse({
      text: "I'm sorry you're feeling this way. That sounds heavy. We don't have to figure out everything — a small physical reset can sometimes make the next hour a little more manageable.",
      suggestions: [
        'Have a glass of water and sit somewhere with a bit of light.',
        'If you can, take a short shower or splash cool water on your face.',
        'Step outside for a few minutes of daylight if that is available.',
        'Choose one tiny task, like tidying your desk or sending one message.',
        'Reach out to someone you trust, even with a short “today is hard.”',
      ],
      actions: [
        { type: 'journal', label: 'Write it down' },
        { type: 'resources', label: 'View support resources' },
      ],
      followUp: 'What would feel like the gentlest next step for you?',
    }),
  focus: () =>
    makeResponse({
      text: "When focus is slippery, it often helps to shrink the window instead of waiting to feel ready. A 10-minute reset can be enough to get moving.",
      suggestions: [
        'Clear just one small surface in front of you.',
        'Choose a single, tiny starting task.',
        'Set a 10-minute timer and stay with only that.',
        'Silence extra tabs or notifications for that window.',
        'After 10 minutes, decide whether to continue or take a short break.',
      ],
      actions: [{ type: 'study', label: 'Start a 10-minute focus reset' }],
      followUp: 'What is the smallest version of the task you could start with?',
    }),
  sleep: () =>
    makeResponse({
      text: "Feeling exhausted can make everything else feel sharper. A few sleep-friendly habits tonight may help more than pushing through.",
      suggestions: [
        'Keep the next hour a little dimmer and quieter if you can.',
        'Avoid starting a new study sprint right before bed.',
        'Write tomorrow’s first task down so your mind can set it aside.',
        'Skip extra caffeine late in the day.',
        'Give yourself a consistent wind-down, even if sleep doesn’t come immediately.',
      ],
      actions: [{ type: 'breathing', label: 'Try a calming breath' }],
      followUp: 'Has this been more about falling asleep, staying asleep, or just feeling worn out?',
    }),
  default: () =>
    makeResponse({
      text: 'Thanks for telling me. Sometimes putting it into words already makes things a little clearer.',
      suggestions: [
        'Identify what feels hardest in this moment.',
        'Take a short pause before the next demand.',
        'Write a few thoughts down without editing them.',
        'Talk to someone you trust if that feels possible.',
      ],
      followUp: 'What feels most present for you right now — the feeling, the situation, or what happens next?',
    }),
}

export function generateReply(userText) {
  if (detectSafety(userText)) {
    return {
      isSafety: true,
      category: 'safety',
      text: "I'm really sorry you're dealing with something this heavy. You deserve immediate support from a real person right now.",
      extra:
        'If you may be in immediate danger, contact local emergency services or go to the nearest emergency department.',
      suggestions: [],
      actions: [{ type: 'resources', label: 'View support resources' }],
    }
  }

  const category = detectCategory(userText)
  const builder = RESPONSES[category] || RESPONSES.default
  return { ...builder(), category }
}

export const INTRO_MESSAGE = {
  id: 'intro',
  role: 'assistant',
  text: "Hey 👋 I'm MindMate. You can tell me what's been on your mind. I'll listen and suggest small, practical ways to support your wellbeing.",
  createdAt: Date.now(),
}

export const SUGGESTION_CHIPS = [
  "I'm feeling stressed",
  "I can't focus",
  "I'm overwhelmed",
  'I feel lonely',
  "I'm anxious about exams",
  'I just want to talk',
]
