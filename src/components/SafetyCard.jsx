import { Link } from 'react-router-dom'
import { HeartHandshake, School, Stethoscope } from 'lucide-react'

export default function SafetyCard() {
  return (
    <section
      className="rounded-[1.75rem] border border-rose-200 bg-rose-50/90 p-5 shadow-sm"
      role="alert"
    >
      <h3 className="text-lg font-bold text-rose-950">You deserve real support right now</h3>
      <p className="mt-2 text-sm leading-relaxed text-rose-900/80">
        I&apos;m really sorry you&apos;re dealing with something this heavy. You deserve immediate
        support from a real person right now.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-rose-900/80">
        If you may be in immediate danger, contact local emergency services or go to the nearest
        emergency department.
      </p>
      <div className="mt-4 grid gap-3">
        <article className="rounded-2xl bg-white p-4">
          <div className="mb-1 flex items-center gap-2 font-semibold text-violet-950">
            <HeartHandshake size={16} /> Talk to someone you trust
          </div>
          <p className="text-sm text-violet-800/75">
            Reach out to a friend, family member, faculty mentor, counsellor, or another trusted
            person and tell them clearly that you need support.
          </p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <div className="mb-1 flex items-center gap-2 font-semibold text-violet-950">
            <School size={16} /> Campus support
          </div>
          <p className="text-sm text-violet-800/75">
            Contact your college counselling or student support service.
          </p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <div className="mb-1 flex items-center gap-2 font-semibold text-violet-950">
            <Stethoscope size={16} /> Professional support
          </div>
          <p className="text-sm text-violet-800/75">
            Use a verified mental-health or crisis support service available in your region.
          </p>
        </article>
      </div>
      <Link
        to="/resources"
        className="mt-4 inline-flex rounded-full bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
      >
        View support resources
      </Link>
    </section>
  )
}
