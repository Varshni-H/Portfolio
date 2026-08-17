function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export default function ChatMessage({ message, onAction }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-3 shadow-sm sm:max-w-[75%] ${
          isUser
            ? 'rounded-br-md bg-gradient-to-br from-violet-600 to-indigo-500 text-white'
            : 'rounded-bl-md border border-violet-100 bg-white text-violet-950'
        }`}
      >
        {!isUser && (
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-violet-400">
            MindMate
          </p>
        )}
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.text}</p>
        {message.extra && (
          <p className="mt-2 text-sm leading-relaxed text-violet-800">{message.extra}</p>
        )}
        {message.suggestions?.length > 0 && (
          <ol className="mt-3 space-y-1.5 text-sm">
            {message.suggestions.map((item, index) => (
              <li key={item} className="flex gap-2">
                <span className="font-semibold text-violet-500">{index + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        )}
        {message.followUp && (
          <p className="mt-3 text-sm italic text-violet-700/80">{message.followUp}</p>
        )}
        {message.actions?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.actions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={() => onAction?.(action)}
                className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
        <p className={`mt-2 text-[10px] ${isUser ? 'text-white/70' : 'text-violet-400'}`}>
          {formatTime(message.createdAt)}
        </p>
      </div>
    </div>
  )
}
