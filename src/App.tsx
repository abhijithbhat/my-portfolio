import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Contact, Story } from './Story'
import { Hero } from './Hero'
import { Header } from './Header'
import { Gallery } from './Gallery'
import { Opening } from './Opening'
import { RoomPage, CvPage } from './Rooms'
import { roomById } from './data/portfolio'
import {
  frameDoor,
  frame,
  readPage,
  reducedMotion,
  showAnchor,
  type Page,
  type Passage,
} from './route'

const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
const home: Page = { kind: 'home', anchor: 'rooms' }
function App() {
  const [page, setPage] = useState(() => readPage(new URL(location.href)))
  const [intro, setIntro] = useState(() => !reducedMotion())
  const [passage, setPassage] = useState<Passage | null>(null)
  const display = useRef<Page>(page)
  const travelling = useRef(false)
  const version = useRef(0)
  const finishIntro = useCallback(() => setIntro(false), [])
  const paint = (next: Page) => {
    display.current = next
    setPage(next)
  }
  const navigate = useCallback(async (next: Page) => {
    const ticket = ++version.current
    const current = display.current
    const active = () => ticket === version.current
    const step = async (ms: number) => {
      await pause(ms)
      return active()
    }
    const finish = (page: Page) => {
      paint(page)
      travelling.current = false
      setPassage(null)
      void frame().then(() => {
        if (!active()) return
        showAnchor(page.anchor)
        const main = document.querySelector<HTMLElement>('main')
        if (main) {
          main.tabIndex = -1
          main.focus({ preventScroll: true })
        }
      })
    }
    setIntro(false)
    if (
      next.kind !== 'room' ||
      reducedMotion() ||
      (current.kind === 'room' && current.room === next.room && !travelling.current)
    ) {
      if (next.kind === 'home' && current.kind === 'home' && !travelling.current) {
        paint(next)
        setPassage(null)
        showAnchor(next.anchor, true)
      } else finish(next)
      return
    }
    travelling.current = true
    const target = next.room
    if (current.kind !== 'home') {
      const old = current.kind === 'room' ? current.room : target
      setPassage({ stage: 'cover', door: old })
      if (!(await step(240))) return
      paint(home)
      setPassage({ stage: 'return', door: old })
      await frame()
      if (!active()) return
      showAnchor('rooms')
      frameDoor(old)
      if (!(await step(180))) return
      setPassage({ stage: 'close', door: old })
      if (!(await step(540))) return
    } else {
      setPassage({ stage: 'choose', door: target })
      const gallery = document.getElementById('rooms'),
        near = gallery && Math.abs(gallery.getBoundingClientRect().top - 68) < 95
      if (!near) {
        showAnchor('rooms', true)
        if (!(await step(420))) return
        showAnchor('rooms')
      }
    }
    setPassage({ stage: 'choose', door: target })
    await frame()
    if (!active()) return
    frameDoor(target)
    if (!(await step(170))) return
    setPassage({ stage: 'open', door: target })
    if (!(await step(470))) return
    setPassage({ stage: 'enter', door: target })
    if (!(await step(540))) return
    paint(next)
    setPassage({ stage: 'reveal', door: target })
    await frame()
    if (!active()) return
    showAnchor(next.anchor)
    if (!(await step(170))) return
    finish(next)
  }, [])
  useEffect(() => {
    const onPop = () => {
      void navigate(readPage(new URL(location.href)))
    }
    history.scrollRestoration = 'manual'
    window.addEventListener('popstate', onPop)
    const original = readPage(new URL(location.href))
    void frame().then(() => {
      if (version.current === 0) showAnchor(original.anchor)
    })
    return () => {
      window.removeEventListener('popstate', onPop)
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
            <Gallery passage={passage} />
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
      <div className="portal-veil" aria-hidden="true" data-stage={passage?.stage} />
    </div>
  )
}
export default App
