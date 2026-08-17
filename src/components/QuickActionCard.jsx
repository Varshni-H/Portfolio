export default function QuickActionCard({ icon: Icon, title, description, gradient, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-[1.75rem] border border-white/70 bg-white/70 p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200/50"
    >
      <span
        className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-md`}
      >
        <Icon size={22} />
      </span>
      <h3 className="text-lg font-bold text-violet-950">{title}</h3>
      <p className="mt-1 text-sm text-violet-800/70">{description}</p>
    </button>
  )
}
