import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { attachCord } from './cord'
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
  const rig = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!rig.current) return
    return attachCord(rig.current, () => {
      const next = document.documentElement.dataset.theme !== 'light'
      const theme = next ? 'light' : 'dark'
      document.documentElement.dataset.theme = theme
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next ? '#f3eee4' : '#191c1a')
      try {
        localStorage.setItem('amb-theme', theme)
      } catch {
        /* Theme still works for this visit. */
      }
      setLight(next)
    })
  }, [])
  return (
    <div ref={rig} className="cord-rig">
      <svg className="cord-thread" width="1" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <path id="theme-cord-line" d="M0 0 V145" />
        </defs>
        <g fill="none" strokeLinecap="round">
          <use
            href="#theme-cord-line"
            stroke="#17130f"
            opacity=".26"
            strokeWidth="4.5"
            transform="translate(2.6 1)"
          />
          <use href="#theme-cord-line" stroke="#79694f" strokeWidth="3.6" />
          <use href="#theme-cord-line" stroke="#e2d4b6" strokeWidth="2.35" />
          <use href="#theme-cord-line" stroke="#998567" strokeWidth="1.9" strokeDasharray="1 3.2" />
          <use
            className="cord-grip"
            href="#theme-cord-line"
            stroke="transparent"
            strokeWidth="13"
          />
        </g>
      </svg>
      <button
        type="button"
        className="cord"
        title="Drag to swing. Pull down to switch theme."
        aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
        aria-pressed={light}
      >
        <i className="cord-cap" aria-hidden="true" />
        <i className="cord-knob" aria-hidden="true" />
      </button>
    </div>
  )
}

export function Header({ page }: { page: Page }) {
  const [menu, setMenu] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const menuToggle = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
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
    navigation.current?.querySelector('a')?.focus({ preventScroll: true })
    const closeOutside = (event: Event) => {
      const target = event.target as Node
      if (!navigation.current?.contains(target) && !menuToggle.current?.contains(target))
        setMenu(false)
    }
    const desktop = matchMedia('(min-width: 951px)')
    const close = () => setMenu(false)
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        menuToggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      desktop.removeEventListener('change', close)
    }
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
          ref={navigation}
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
