import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/companion', label: 'Companion' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/journal', label: 'Journal' },
  { to: '/resources', label: 'Resources' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { profile } = useApp()
  const navigate = useNavigate()
  const initial = profile.name?.trim()?.charAt(0)?.toUpperCase() || 'M'

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/55 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 rounded-full"
          aria-label="MindMate home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-300/50">
            <Sparkles size={16} />
          </span>
          <span className="text-lg font-bold tracking-tight text-violet-950">MindMate</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-sm shadow-violet-300'
                      : 'text-violet-900/70 hover:bg-violet-50 hover:text-violet-950'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-teal-200 to-violet-200 text-sm font-bold text-violet-900 shadow-inner"
            aria-label={profile.name ? `Profile for ${profile.name}` : 'Student profile'}
          >
            {initial}
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-violet-900 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-violet-100 bg-white/90 px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-sm font-medium ${
                      isActive ? 'bg-violet-600 text-white' : 'text-violet-900 hover:bg-violet-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
