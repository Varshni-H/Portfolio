import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, Trash2 } from 'lucide-react'
import ChatMessage from '../components/ChatMessage'
import SafetyCard from '../components/SafetyCard'
import { useApp } from '../context/AppContext'
import { clearMessages, getMessages, saveMessages } from '../utils/storage'
import { generateReply, INTRO_MESSAGE, SUGGESTION_CHIPS } from '../utils/wellnessAI'

function createMessage(role, payload) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    createdAt: Date.now(),
    ...payload,
  }
}

export default function Companion() {
  const navigate = useNavigate()
  const { setBreathingOpen } = useApp()
  const [messages, setMessages] = useState(() => {
    const stored = getMessages()
    return stored.length ? stored : [INTRO_MESSAGE]
  })
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    saveMessages(messages)
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const handleAction = (action) => {
    if (action.type === 'breathing') setBreathingOpen(true)
    if (action.type === 'grounding') navigate('/wellness#grounding')
    if (action.type === 'journal') navigate('/journal')
    if (action.type === 'resources') navigate('/resources')
    if (action.type === 'study') navigate('/wellness#study')
  }

  const sendText = (text) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return

    const userMessage = createMessage('user', { text: trimmed })
    setMessages((current) => [...current, userMessage])
    setInput('')
    setTyping(true)

    const delay = 700 + Math.floor(Math.random() * 300)
    timeoutRef.current = setTimeout(() => {
      const reply = generateReply(trimmed)
      const assistantMessage = createMessage('assistant', {
        text: reply.text,
        extra: reply.extra,
        suggestions: reply.suggestions,
        actions: reply.actions,
        followUp: reply.followUp,
        isSafety: reply.isSafety,
      })
      setMessages((current) => [...current, assistantMessage])
      setTyping(false)
    }, delay)
  }

  const onSubmit = (event) => {
    event.preventDefault()
    sendText(input)
  }

  const resetChat = () => {
    clearTimeout(timeoutRef.current)
    setTyping(false)
    const intro = { ...INTRO_MESSAGE, createdAt: Date.now() }
    setMessages([intro])
    clearMessages()
    saveMessages([intro])
  }

  const showSafety = messages.some((message) => message.isSafety)

  return (
    <div className="mx-auto flex min-h-[calc(100svh-8rem)] max-w-3xl flex-col px-4 py-6 sm:px-6">
      <header className="mb-4 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-violet-950">MindMate Companion</h1>
            <p className="mt-1 text-sm text-violet-700">Here to listen • Private on this device</p>
          </div>
          <button
            type="button"
            onClick={resetChat}
            className="inline-flex items-center gap-1 rounded-full border border-violet-200 px-3 py-2 text-xs font-semibold text-violet-800 hover:bg-white"
          >
            <Trash2 size={14} /> Clear conversation
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        {messages.map((message) => (
          <div key={message.id} className="space-y-3">
            <ChatMessage message={message} onAction={handleAction} />
            {message.isSafety && <SafetyCard />}
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="rounded-3xl rounded-bl-md border border-violet-100 bg-white px-4 py-3">
              <div className="flex gap-1">
                <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
                <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
                <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {!showSafety && (
        <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {SUGGESTION_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendText(chip)}
              className="shrink-0 rounded-full border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-50"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={onSubmit}
        className="sticky bottom-3 flex items-center gap-2 rounded-full border border-violet-100 bg-white p-2 shadow-lg"
      >
        <label className="sr-only" htmlFor="chat-input">
          What&apos;s on your mind?
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="What's on your mind?"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          className="grid h-10 w-10 place-items-center rounded-full bg-violet-600 text-white disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={16} />
        </button>
      </form>
      <p className="pb-4 text-center text-[11px] text-violet-700/70">
        MindMate provides general wellbeing support and is not a substitute for professional mental
        health care.
      </p>
    </div>
  )
}
