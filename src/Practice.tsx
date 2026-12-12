import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { isPracticeStats, type PracticeStats } from '../shared/leetcode'
import snapshot from './data/practice.json'
import { leetCode } from './data/portfolio'
import { NewTabLink } from './NewTabLink'

const key = 'amb-leetcode-v1'
function previousStats(): PracticeStats {
  try {
    const old = JSON.parse(localStorage.getItem(key) || 'null')
    if (isPracticeStats(old) && Date.parse(old.checkedAt) > Date.parse(snapshot.checkedAt))
      return old
  } catch {
    /* Use the last verified bundled count. */
  }
  return snapshot
}
function usePractice() {
  const [stats, setStats] = useState<PracticeStats>(previousStats)
  useEffect(() => {
    const controller = new AbortController()
    let pending = false,
      next = 0
    async function refresh() {
      if (pending || Date.now() < next || document.hidden) return
      pending = true
      try {
        const res = await fetch('/api/leetcode', { signal: controller.signal })
        if (!res.ok) throw Error('Unavailable')
        const fresh: unknown = await res.json()
        if (!isPracticeStats(fresh)) throw Error('Incomplete snapshot')
        if (!controller.signal.aborted) {
          setStats((old) =>
            Date.parse(fresh.checkedAt) >= Date.parse(old.checkedAt) ? fresh : old,
          )
          try {
            localStorage.setItem(key, JSON.stringify(fresh))
          } catch {
            /* Keep the in-memory copy. */
          }
        }
        next = Date.now() + 3600000
      } catch {
        next = Date.now() + 300000
      } finally {
        pending = false
      }
    }
    void refresh()
    const id = setInterval(refresh, 300000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      controller.abort()
      clearInterval(id)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return stats
}
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
function Calendar({ stats }: { stats: PracticeStats }) {
  const last = new Date(stats.checkedAt)
  last.setUTCHours(0, 0, 0, 0)
  const first = new Date(last)
  first.setUTCDate(first.getUTCDate() - first.getUTCDay() - 15 * 7)
  const days = []
  for (const day = new Date(first); day <= last; day.setUTCDate(day.getUTCDate() + 1)) {
    const iso = day.toISOString().slice(0, 10),
      value = stats.calendar[iso] || 0
    days.push(
      <i
        key={iso}
        title={dayFormat.format(day) + ' · ' + value + ' submissions'}
        data-level={Math.min(value, 4)}
      />,
    )
  }
  return (
    <div className="activity">
      <div>
        <h3>Submission activity</h3>
        <span className="micro">Last 16 weeks</span>
      </div>
      <div
        className="heatmap"
        role="img"
        aria-label={'Submission activity in the 16 weeks ending ' + dayFormat.format(last)}
      >
        {days}
      </div>
      <div className="map-dates">
        <span>{dayFormat.format(first)}</span>
        <span>{dayFormat.format(last)}</span>
      </div>
    </div>
  )
}
export function Practice({ compact = false }: { compact?: boolean }) {
  const stats = usePractice()
  return (
    <section
      className={'practice-panel' + (compact ? ' compact' : '')}
      aria-label="LeetCode statistics"
    >
      <div className="stats-head">
        <span className="eyebrow">
          <i className="signal" />
          LeetCode · abhijith29
        </span>
        <NewTabLink className="text-link" href={leetCode}>
          View profile <ArrowUpRight size={15} />
        </NewTabLink>
      </div>
      <div className="stats-main">
        <div className="solved">
          <strong>{stats.total}</strong>
          <span>problems solved</span>
        </div>
        <dl className="difficulties">
          {(
            [
              ['Easy', stats.easy],
              ['Medium', stats.medium],
              ['Hard', stats.hard],
            ] as const
          ).map(([name, n]) => (
            <div key={name}>
              <dt>
                <i className={name.toLowerCase()} />
                {name}
              </dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
      </div>
      {!compact && (
        <>
          <Calendar stats={stats} />
          <div className="practice-extra">
            <span>
              {stats.activeDays} active days in {stats.year}
            </span>
            {stats.badges.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </>
      )}
      <p className="verified">
        Last checked {dayFormat.format(new Date(stats.checkedAt))}. Updates automatically from the
        public profile.
      </p>
    </section>
  )
}
