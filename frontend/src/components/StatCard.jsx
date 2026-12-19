export default function StatCard({ label, value, icon: Icon, tone }) {
  return <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
    <div>
      <dt className="text-sm font-medium text-slate-600">{label}</dt>
      <dd className="mt-2 text-3xl font-bold tabular-nums">{value}</dd>
    </div>
    <Icon aria-hidden className={`size-10 rounded-xl p-2.5 ${tone}`} />
  </div>
}
