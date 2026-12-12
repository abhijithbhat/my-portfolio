import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { travelGallery } from './passage'
import { Contact, Story } from './Story'
import { Hero } from './Hero'
import { Header } from './Header'
import { Gallery } from './Gallery'
import { Opening } from './Opening'
import { RoomPage, CvPage } from './Rooms'
import { roomById } from './data/portfolio'
import {
  captureVisit,
  centerDoor,
  readPage,
  reducedMotion,
  restoreVisit,
  showAnchor,
  type Page,
  type Visit,
} from './route'

const galleryPage: Page = { kind: 'home', anchor: 'rooms' }

function App() {
  const [page, setPage] = useState(() => readPage(new URL(location.href)))
  const [intro, setIntro] = useState(() => page.kind === 'home' && !page.anchor && !reducedMotion())
  const [indexOpen, setIndexOpen] = useState(false)
  const visits = useRef(new Map<number, Visit>())
  const entry = useRef<number>(history.state?.portfolioEntry ?? 0)
  const display = useRef(page)
  const layer = useRef<HTMLDivElement>(null)
  const trip = useRef<AbortController | null>(null)
  const finishIntro = useCallback(() => setIntro(false), [])
  const navigate = useCallback((next: Page, saved?: Visit) => {
    const current = display.current
    const interrupted = trip.current !== null
    trip.current?.abort()
    trip.current = null
    const overlay = layer.current!
    const shade = overlay.querySelector<HTMLElement>('.portal-veil')!
    shade.style.opacity = '0'
    document.documentElement.removeAttribute('data-passing')
    setIntro(false)
    const paint = (target: Page) => {
      display.current = target
      flushSync(() => {
        setPage(target)
        if (saved || target.kind !== 'home') setIndexOpen(saved?.indexOpen ?? false)
      })
    }
    if (saved) {
      paint(next)
      restoreVisit(saved)
      return
    }
    const arrive = (smooth = false) => {
      paint(next)
      showAnchor(next.anchor, smooth)
      if (next.kind === 'home' && next.anchor === 'rooms' && current.kind === 'room')
        centerDoor('door-' + current.room)
      const target =
        document.getElementById(next.anchor) ?? document.querySelector<HTMLElement>('main')
      if (target) {
        if (!target.matches('a[href], button, input, select, textarea, [tabindex]'))
          target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    }
    const roomChange =
      next.kind === 'room' && (current.kind !== 'room' || current.room !== next.room || interrupted)
    const backToWall = next.kind === 'home' && next.anchor === 'rooms' && current.kind === 'room'
    if (reducedMotion() || document.hidden || (!roomChange && !backToWall)) {
      arrive(next.kind === 'home' && current.kind === 'home' && !interrupted)
      return
    }
    const controller = new AbortController()
    trip.current = controller
    document.documentElement.setAttribute('data-passing', '')
    void travelGallery({
      from: current.kind === 'room' ? current.room : undefined,
      to: next.kind === 'room' ? next.room : undefined,
      homeVisible: current.kind === 'home',
      showGallery: () => {
        if (display.current.kind !== 'home') paint(galleryPage)
      },
      arrive,
      layer: overlay,
      signal: controller.signal,
    })
      .catch(() => {
        if (!controller.signal.aborted) arrive()
      })
      .finally(() => {
        if (trip.current !== controller) return
        shade.style.opacity = '0'
        trip.current = null
        document.documentElement.removeAttribute('data-passing')
      })
  }, [])
  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      if (!trip.current) visits.current.set(entry.current, captureVisit())
      entry.current = event.state?.portfolioEntry ?? 0
      navigate(readPage(new URL(location.href)), visits.current.get(entry.current))
    }
    const finishHiddenTrip = () => {
      if (document.hidden && trip.current) navigate(readPage(new URL(location.href)))
    }
    history.scrollRestoration = 'manual'
    window.addEventListener('popstate', onPop)
    document.addEventListener('visibilitychange', finishHiddenTrip)
    const initialPage = display.current
    let active = true
    const initial = requestAnimationFrame(() => {
      if (initialPage !== display.current || trip.current) return
      showAnchor(initialPage.anchor)
      const y = window.scrollY
      if (!initialPage.anchor) return
      void document.fonts.ready.then(() => {
        if (active && initialPage === display.current && !trip.current && window.scrollY === y)
          showAnchor(initialPage.anchor)
      })
    })
    return () => {
      active = false
      cancelAnimationFrame(initial)
      trip.current?.abort()
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('visibilitychange', finishHiddenTrip)
    }
  }, [navigate])
  useEffect(() => {
    const name =
      page.kind === 'room'
        ? roomById(page.room)?.name
        : page.kind === 'cv'
          ? 'CV'
          : page.kind === 'missing'
            ? 'Page unavailable'
            : 'AI & ML portfolio'
    document.title = 'Abhijith M Bhat — ' + name
  }, [page])
  useEffect(() => {
    if (!intro) return
    const old = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = old
    }
  }, [intro])
  function follow(e: MouseEvent<HTMLDivElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]')
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return
    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin) return
    const next = readPage(url)
    if (next.kind === 'missing') return
    e.preventDefault()
    if (url.href !== location.href) {
      if (!trip.current) visits.current.set(entry.current, captureVisit(a))
      entry.current += 1
      visits.current.delete(entry.current)
      history.pushState({ portfolioEntry: entry.current }, '', url)
    }
    void navigate(next)
  }
  return (
    <div className="site" onClick={follow}>
      {intro && <Opening onFinish={finishIntro} />}
      <div inert={intro || undefined}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header page={page} />
        {page.kind === 'home' ? (
          <main id="main-content">
            <div id="top" />
            <Hero />
            <Gallery indexOpen={indexOpen} onIndexChange={setIndexOpen} />
            <Story />
          </main>
        ) : page.kind === 'room' ? (
          <RoomPage key={page.room} room={roomById(page.room)!} />
        ) : page.kind === 'cv' ? (
          <CvPage />
        ) : (
          <main id="main-content" className="missing wrap">
            <h1>Page unavailable.</h1>
            <a href="/">Return home</a>
          </main>
        )}
        <Contact />
      </div>
      <div className="passage-layer" aria-hidden="true" ref={layer}>
        <div className="portal-veil" />
      </div>
    </div>
  )
}
export default App
