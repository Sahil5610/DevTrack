import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { CircleCheck, CircleDot, Clock, Layers } from 'lucide-react'
import StatCard from './StatCard'

const priorities = [
  ['Low', '#60a5fa'], ['Medium', '#2563eb'], ['High', '#f59e0b'], ['Critical', '#e11d48'],
]

export default function IssueCharts({ stats }) {
  const statuses = [
    { name: 'Open', value: stats.openIssues, fill: '#2563eb', icon: CircleDot, tone: 'bg-primary-light text-primary' },
    { name: 'In progress', value: stats.inProgressIssues, fill: '#f59e0b', icon: Clock, tone: 'bg-amber-50 text-amber-700' },
    { name: 'Resolved', value: stats.resolvedIssues, fill: '#059669', icon: CircleCheck, tone: 'bg-emerald-50 text-emerald-700' },
  ]
  const bars = priorities.map(([name, fill]) => ({
    name, fill, value: stats.priorityDistribution[name.toLowerCase()] ?? 0,
  }))

  return <>
    <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <StatCard label="Total issues" value={stats.totalIssues} icon={Layers} tone="bg-indigo-50 text-indigo-600" />
      {statuses.map(item => <StatCard key={item.name} label={item.name} value={item.value} icon={item.icon} tone={item.tone} />)}
    </dl>
    {stats.totalIssues === 0 ?
      <p className="mt-6 text-slate-600">No issues yet. Charts will appear when issues are added.</p> :
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Issues by status</h2>
          <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative h-48 w-48">
              <div aria-hidden className="h-full">
                <ResponsiveContainer>
                  <PieChart accessibilityLayer={false}>
                    <Pie data={statuses} dataKey="value" innerRadius="73%" outerRadius="98%" isAnimationActive={false} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="absolute inset-0 grid place-content-center text-center text-xs text-slate-600">
                <strong className="text-2xl text-ink">{stats.resolutionRate}%</strong>Resolution rate
              </p>
            </div>
            <ul className="w-full space-y-4 sm:flex-1">
              {statuses.map(({ name, value, fill }) =>
                <li key={name} className="flex items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: fill }} />
                  {name}<strong className="ml-auto">{value}</strong>
                </li>
              )}
            </ul>
          </div>
        </section>
        <section className="min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Issues by priority</h2>
          <div className="mt-4 grid h-48 grid-cols-[auto_1fr_auto] gap-4 text-sm">
            <ul className="grid grid-rows-4 items-center">{bars.map(b => <li key={b.name}>{b.name}</li>)}</ul>
            <div aria-hidden className="min-w-0">
              <ResponsiveContainer>
                <BarChart data={bars} layout="vertical" margin={{ top: 0, bottom: 0 }} accessibilityLayer={false}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" hide />
                  <Bar dataKey="value" barSize={14} radius={7} background={{ fill: '#f1f5f9', radius: 7 }} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <ul className="grid grid-rows-4 items-center text-right font-bold">{bars.map(b =>
              <li key={b.name}><span className="sr-only">{b.name} </span>{b.value}</li>
            )}</ul>
          </div>
        </section>
      </div>}
  </>
}
