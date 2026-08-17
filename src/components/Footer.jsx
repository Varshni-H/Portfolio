import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/60 bg-white/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-bold text-violet-950">MindMate</p>
            <p className="mt-1 max-w-sm text-sm text-violet-800/70">
              Supporting student wellbeing, one small step at a time.
            </p>
          </div>
          <div className="flex gap-5 text-sm font-medium text-violet-800">
            <Link to="/wellness" className="hover:text-violet-950">
              Wellness
            </Link>
            <Link to="/journal" className="hover:text-violet-950">
              Journal
            </Link>
            <Link to="/resources" className="hover:text-violet-950">
              Resources
            </Link>
          </div>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-violet-800/65">
          MindMate provides general wellbeing support and is not a substitute for professional
          mental health care.
        </p>
      </div>
    </footer>
  )
}
