import { lazy, Suspense, useEffect, useState } from 'react'
import { getIssues } from '../services/issueService'
import { getStats } from '../services/statsService'

const IssueCharts = lazy(() => import('../components/IssueCharts'))

function LiveSection({ load, label, children }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let active = true
    load().then(data => {
      if (active) setResult({ data })
    }).catch(() => {
      if (active) setResult({ error: true })
    })
    return () => { active = false }
  }, [load, attempt])

  if (!result) return <p role="status" className="py-6 text-slate-600">Loading {label}…</p>
  if (result.error || result.data == null) {
    return <div role="alert" className="flex flex-wrap items-center gap-4 rounded-xl bg-surface p-5">
      Couldn’t load {label}.
      <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
        aria-label={`Retry loading ${label}`}
        onClick={() => {
          setResult(null)
          setAttempt(n => n + 1)
        }}>Retry</button>
    </div>
  }
  return children(result.data)
}

const dates = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
const tones = {
  Open: 'bg-primary-light text-primary-hover',
  'In Progress': 'bg-amber-50 text-amber-800',
  Resolved: 'bg-emerald-50 text-emerald-800',
  Critical: 'text-rose-700',
  High: 'text-orange-700',
  Medium: 'text-blue-700',
  Low: 'text-slate-600',
}

function RecentIssues({ issues }) {
  if (!issues.length) return <p className="py-6 text-slate-600">No issues have been created yet.</p>
  return <ul className="divide-y divide-line">
    {issues.slice(0, 5).map(issue =>
      <li key={issue._id} className="grid grid-cols-2 items-center gap-3 py-4 text-sm md:grid-cols-[1fr_8rem_6rem_8rem]">
        <h3 className="col-span-2 font-semibold wrap-anywhere md:col-span-1">{issue.title}</h3>
        <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${tones[issue.status]}`}>{issue.status}</span>
        <span className={`font-medium ${tones[issue.priority]}`}>{issue.priority} priority</span>
        <time dateTime={issue.createdAt} className="col-span-2 text-slate-600 md:col-span-1 md:text-right">
          <span className="sr-only">Created </span>{dates.format(new Date(issue.createdAt))}
        </time>
      </li>
    )}
  </ul>
}

export default function Dashboard() {
  return <>
    <LiveSection load={getStats} label="issue statistics">
      {stats => <Suspense fallback={<p role="status">Loading charts…</p>}>
        <IssueCharts stats={stats} />
      </Suspense>}
    </LiveSection>
    <section className="mt-6 rounded-2xl border border-line bg-surface px-5 pt-5 shadow-sm">
      <h2 className="border-b border-line pb-4 text-lg font-semibold">Recent issues</h2>
      <LiveSection load={getIssues} label="recent issues">
        {issues => <RecentIssues issues={issues} />}
      </LiveSection>
    </section>
  </>
}
