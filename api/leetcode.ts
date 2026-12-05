import type { IncomingMessage, ServerResponse } from 'node:http'
import { isPracticeStats } from '../shared/leetcode.js'

const query =
  'query PortfolioStats($username:String!,$year:Int!) { matchedUser(username:$username) { submitStatsGlobal { acSubmissionNum { difficulty count } } badges { displayName } userCalendar(year:$year) { totalActiveDays submissionCalendar } } }'
let cached: { payload: string; until: number } | undefined
let inFlight: Promise<string> | undefined

async function getSnapshot() {
  const checkedAt = new Date().toISOString()
  const year = Number(checkedAt.slice(0, 4))
  const upstream = await fetch('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com/u/abhijith29/',
      'User-Agent': 'AbhijithPortfolio/1.0',
    },
    body: JSON.stringify({ query, variables: { username: 'abhijith29', year } }),
    signal: AbortSignal.timeout(5500),
  })
  if (!upstream.ok) throw new Error('LeetCode request failed')
  const answer = (await upstream.json()) as {
    errors?: unknown
    data?: {
      matchedUser?: {
        submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] }
        badges: { displayName: string }[]
        userCalendar: { totalActiveDays: number; submissionCalendar: string }
      }
    }
  }
  const user = answer.data?.matchedUser
  if (!user || answer.errors) throw new Error('Profile unavailable')
  const counts = Object.fromEntries(
    user.submitStatsGlobal.acSubmissionNum.map((row: { difficulty: string; count: number }) => [
      row.difficulty,
      row.count,
    ]),
  )
  const calendar: Record<string, number> = {}
  for (const [seconds, count] of Object.entries(JSON.parse(user.userCalendar.submissionCalendar))) {
    const day = new Date(Number(seconds) * 1000).toISOString().slice(0, 10)
    calendar[day] = Number(count)
  }
  const stats = {
    total: counts.All,
    easy: counts.Easy,
    medium: counts.Medium,
    hard: counts.Hard,
    activeDays: user.userCalendar.totalActiveDays,
    year,
    checkedAt,
    calendar,
    badges: user.badges.map((badge: { displayName: string }) => badge.displayName),
  }
  if (!isPracticeStats(stats)) throw new Error('Incomplete profile')
  const payload = JSON.stringify(stats)
  cached = { payload, until: Date.now() + 3600000 }
  return payload
}

export default async function leetcode(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    res.writeHead(405).end()
    return
  }
  try {
    const payload =
      cached && cached.until > Date.now()
        ? cached.payload
        : await (inFlight ??= getSnapshot().finally(() => {
            inFlight = undefined
          }))
    res.setHeader('Cache-Control', 'public, max-age=300')
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.writeHead(200).end(req.method === 'HEAD' ? undefined : payload)
  } catch {
    res.setHeader('Cache-Control', 'no-store')
    res
      .writeHead(503)
      .end(
        req.method === 'HEAD'
          ? undefined
          : JSON.stringify({ error: 'Profile temporarily unavailable' }),
      )
  }
}
