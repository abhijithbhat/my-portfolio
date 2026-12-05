import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { rooms } from './data/portfolio'
import type { Page } from './route'

const time = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const date = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
})
function ThemeCord() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const [drag, setDrag] = useState(0)
  const start = useRef<number | null>(null)
  const blockClick = useRef(false)
  function toggle() {
    const next = document.documentElement.dataset.theme !== 'light'
    document.documentElement.dataset.theme = next ? 'light' : 'dark'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#f3eee4' : '#191c1a')
    try {
      localStorage.setItem('amb-theme', next ? 'light' : 'dark')
    } catch {
      /* Theme still works for this visit. */
    }
    setLight(next)
  }
  return (
    <button
      className={'cord' + (drag ? ' pulled' : '')}
      title="Pull to change theme"
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={light}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        start.current = e.clientY
        blockClick.current = false
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (start.current !== null) setDrag(Math.max(0, Math.min(48, e.clientY - start.current)))
      }}
      onPointerUp={(e) => {
        if (start.current !== null && e.clientY - start.current > 12) {
          toggle()
          blockClick.current = true
        }
        start.current = null
        setDrag(0)
      }}
      onPointerCancel={() => {
        start.current = null
        setDrag(0)
      }}
      onClick={() => {
        if (!blockClick.current) toggle()
        blockClick.current = false
      }}
    >
      <span className="cord-assembly" style={{ transform: 'translateY(' + drag + 'px)' }}>
        <i className="cord-line" />
        <i className="cord-cap" />
        <i className="cord-knob" />
      </span>
    </button>
  )
}
export function Header({ page }: { page: Page }) {
  const [menu, setMenu] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const menuToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    const close = () => setMenu(false)
    window.addEventListener('popstate', close)
    return () => window.removeEventListener('popstate', close)
  }, [])
  useEffect(() => {
    if (!menu) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        menuToggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [menu])
  return (
    <header className="masthead">
      <div className="header-inner">
        <a
          href="/"
          className="wordmark"
          onClick={() => setMenu(false)}
          aria-label="Abhijith M Bhat, home"
        >
          ab<span>.</span>
        </a>
        <nav
          id="site-nav"
          className={menu ? 'nav is-visible' : 'nav'}
          aria-label="Main navigation"
          onClick={() => setMenu(false)}
        >
          {rooms.map((r) => (
            <a
              className={page.kind === 'room' && page.room === r.id ? 'current' : ''}
              key={r.id}
              href={'/rooms/' + r.id}
              aria-current={page.kind === 'room' && page.room === r.id ? 'page' : undefined}
            >
              {r.name}
            </a>
          ))}
          <a href="/#my-story">My story</a>
          <a href="/#contact">Contact</a>
        </nav>
        <div className="header-end">
          <span className="local-clock" title="Mangaluru, India">
            <i />
            {time.format(now)} IST <b> / </b>
            {date.format(now)}
          </span>
          <button
            ref={menuToggle}
            className="menu-toggle"
            aria-expanded={menu}
            aria-controls="site-nav"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <ThemeCord />
      </div>
    </header>
  )
}
