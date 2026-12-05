import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react'
import { reducedMotion } from './route'
import './portrait.css'

const roles = ['ML student', 'AI product builder', 'Python developer', 'Flutter developer']
function Calendar() {
  const [leaf, setLeaf] = useState({ index: 0, previous: -1, turn: 0 })
  const [paused, setPaused] = useState(false)
  const [focused, setFocused] = useState(false)
  const flip = () =>
    setLeaf((s) => ({ index: (s.index + 1) % roles.length, previous: s.index, turn: s.turn + 1 }))
  useEffect(() => {
    if (paused || focused || reducedMotion()) return
    const id = setInterval(() => {
      if (!document.hidden) flip()
    }, 4300)
    return () => clearInterval(id)
  }, [paused, focused, leaf.turn])
  return (
    <div className="calendar-block">
      <p className="role-prefix">
        I am <span>{leaf.index < 2 ? 'an' : 'a'}</span>
      </p>
      <button
        className="calendar"
        aria-label={'Current role: ' + roles[leaf.index] + '. Show next role'}
        onClick={flip}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <span className="calendar-rings" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <span className="page-leaf">
          {roles[leaf.index]}
          <small>0{leaf.index + 1} / 04</small>
        </span>
        {leaf.previous >= 0 && (
          <span key={leaf.turn} className="page-leaf turning" aria-hidden="true">
            {roles[leaf.previous]}
            <small>0{leaf.previous + 1} / 04</small>
          </span>
        )}
      </button>
    </div>
  )
}
function Portrait() {
  const figure = useRef<HTMLElement>(null)
  function reveal(e: React.PointerEvent<HTMLElement>) {
    const node = figure.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--x', e.clientX - rect.left + 'px')
    node.style.setProperty('--y', e.clientY - rect.top + 'px')
    node.classList.add('active')
  }
  function clear() {
    figure.current?.classList.remove('active')
  }
  return (
    <div className="portrait-stage">
      <div className="portrait-arch" />
      <div className="portrait-arch inner" />
      <figure
        ref={figure}
        className="portrait-art"
        onPointerMove={reveal}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') reveal(e)
        }}
        onPointerDown={reveal}
        onPointerLeave={clear}
        onPointerCancel={clear}
        onPointerUp={(e) => {
          if (e.pointerType !== 'mouse') clear()
        }}
      >
        <img
          src="/media/abhijith.jpg"
          className="portrait-mono"
          alt="Abhijith M Bhat"
          fetchPriority="high"
          width="1254"
          height="1254"
          draggable="false"
        />
        <img
          src="/media/abhijith.jpg"
          className="portrait-color"
          alt=""
          aria-hidden="true"
          width="1254"
          height="1254"
          draggable="false"
        />
      </figure>
    </div>
  )
}
export function Hero() {
  return (
    <section className="hero" aria-labelledby="greeting">
      <div className="hero-main wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <i className="signal" />
            AI &amp; ML · Mangaluru, India
          </div>
          <h1 id="greeting">
            Hi, I am{' '}
            <em>
              Abhijith<span>.</span>
            </em>
          </h1>
          <Calendar />
          <div className="hero-actions">
            <a className="btn primary" href="/#rooms">
              Explore Projects <ArrowDownRight size={17} />
            </a>
            <a className="btn ghost" href="/cv">
              <FileText size={15} /> View CV <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="hero-foot wrap">
        <span>Abhijith M Bhat</span>
        <a href="/#rooms">
          Scroll to the rooms <ArrowDown size={13} />
        </a>
      </div>
    </section>
  )
}
