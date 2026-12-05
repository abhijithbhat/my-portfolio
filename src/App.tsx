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
import { readPage, reducedMotion, showAnchor, type Page } from './route'

const galleryPage: Page = { kind: 'home', anchor: 'rooms' }

function App() {
  const [page, setPage] = useState(() => readPage(new URL(location.href)))
  const [intro, setIntro] = useState(() => !reducedMotion())
  const display = useRef(page)
  const layer = useRef<HTMLDivElement>(null)
  const trip = useRef<AbortController | null>(null)
  const finishIntro = useCallback(() => setIntro(false), [])
  const navigate = useCallback((next: Page) => {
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
      flushSync(() => setPage(target))
    }
    const arrive = () => {
      paint(next)
      showAnchor(next.anchor)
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
      if (next.kind === 'home' && current.kind === 'home' && !interrupted) {
        paint(next)
        showAnchor(next.anchor, true)
      } else arrive()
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
    const onPop = () => navigate(readPage(new URL(location.href)))
    const finishHiddenTrip = () => {
      if (document.hidden && trip.current) onPop()
    }
    history.scrollRestoration = 'manual'
    window.addEventListener('popstate', onPop)
    document.addEventListener('visibilitychange', finishHiddenTrip)
    const initial = requestAnimationFrame(() => showAnchor(readPage(new URL(location.href)).anchor))
    return () => {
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
    if (
      !a ||
      a.target === '_blank' ||
      a.hasAttribute('download') ||
      a.getAttribute('href')?.startsWith('#')
    )
      return
    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin) return
    const next = readPage(url)
    if (next.kind === 'missing') return
    e.preventDefault()
    if (url.href !== location.href)
      history.pushState(null, '', url.pathname + url.search + url.hash)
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
            <Gallery />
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
