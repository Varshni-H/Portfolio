import { useState } from 'react'
import { HeartHandshake, School, Stethoscope, Users } from 'lucide-react'

export default function Resources() {
  const [modal, setModal] = useState(null)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-violet-950 sm:text-4xl">
          You don&apos;t have to handle everything alone
        </h1>
        <p className="mt-2 text-violet-800/75">
          When self-care isn&apos;t enough, reaching out is a strong next step.
        </p>
      </header>

      <section id="urgent" className="mt-8 rounded-[2rem] border border-rose-200 bg-rose-50 p-6">
        <h2 className="text-xl font-bold text-rose-950">Need urgent help?</h2>
        <p className="mt-2 text-sm leading-relaxed text-rose-900/80">
          If you believe you may hurt yourself or someone else, seek immediate in-person help.
          Contact local emergency services, go to the nearest emergency department, or stay with
          someone you trust.
        </p>
        <a
          href="#support"
          className="mt-4 inline-flex rounded-full bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
        >
          Find support now
        </a>
      </section>

      <section id="support" className="mt-10">
        <h2 className="text-xl font-bold text-violet-950">Campus support</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <article className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm">
            <School className="text-violet-600" />
            <h3 className="mt-3 font-bold text-violet-950">College Counselling Centre</h3>
            <p className="mt-2 text-sm text-violet-800/75">
              Talk privately with a trained counsellor through your institution.
            </p>
            <button
              type="button"
              onClick={() =>
                setModal('Contact your institution’s counselling or student welfare department.')
              }
              className="mt-4 rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Contact campus support
            </button>
          </article>
          <article className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm">
            <Users className="text-teal-600" />
            <h3 className="mt-3 font-bold text-violet-950">Faculty / Mentor Support</h3>
            <p className="mt-2 text-sm text-violet-800/75">
              Reach out to a faculty mentor, class tutor, or trusted staff member.
            </p>
          </article>
          <article className="rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm">
            <HeartHandshake className="text-orange-400" />
            <h3 className="mt-3 font-bold text-violet-950">Friends & Family</h3>
            <p className="mt-2 text-sm text-violet-800/75">
              Tell someone you trust exactly how you&apos;ve been feeling.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-violet-950">Professional support</h2>
        <article className="mt-4 rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm">
          <Stethoscope className="text-indigo-600" />
          <h3 className="mt-3 font-bold text-violet-950">Mental health professional</h3>
          <p className="mt-2 max-w-2xl text-sm text-violet-800/75">
            A psychologist, counsellor, psychiatrist, or qualified mental-health professional can
            provide structured support. Ask your campus health service or a trusted adult how to
            connect with someone in your region.
          </p>
        </article>
      </section>

      <section className="mt-10 rounded-[2rem] bg-white/75 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-violet-950">When to seek additional help</h2>
        <ul className="mt-4 space-y-3 text-sm text-violet-900">
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            Emotions are interfering with daily life.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            Sleep or appetite changes persist.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            Academic functioning is severely affected.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            Anxiety feels difficult to manage.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            You feel unsafe.
          </li>
          <li className="flex gap-3 rounded-2xl bg-rose-50 p-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
            You are thinking about harming yourself — seek immediate in-person or emergency support.
          </li>
        </ul>
      </section>

      <p className="mt-8 text-xs text-violet-700/70">
        MindMate provides general wellbeing support and is not a substitute for professional mental
        health care. We do not list emergency numbers here because they vary by location — use the
        services available where you are.
      </p>

      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-violet-950/30 p-4">
          <div className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-2xl">
            <p className="text-sm leading-relaxed text-violet-900">{modal}</p>
            <button
              type="button"
              onClick={() => setModal(null)}
              className="mt-5 rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
