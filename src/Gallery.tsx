import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  GitPullRequest,
  Layers3,
  Orbit,
  Smartphone,
  Trophy,
} from 'lucide-react'
import { rooms, projects, projectHref } from './data/portfolio'
import { frameDoor, type Passage } from './route'

const symbols = [Orbit, GitPullRequest, Smartphone, Trophy, Layers3]
export function Gallery({ passage }: { passage: Passage | null }) {
  const [index, setIndex] = useState(0)
  const [list, setList] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = rail.current
    if (!el) return
    const update = () => {
      if (el.scrollWidth <= el.clientWidth + 2) return
      const b = el.getBoundingClientRect(),
        mid = b.left + b.width / 2
      const distances = Array.from(el.querySelectorAll<HTMLElement>('.door-link'), (link) => {
        const rect = link.getBoundingClientRect()
        return Math.abs(rect.left + rect.width / 2 - mid)
      })
      setIndex(distances.indexOf(Math.min(...distances)))
    }
    el.addEventListener('scroll', update, { passive: true })
    update()
    return () => el.removeEventListener('scroll', update)
  }, [])
  const nudge = (delta: number) => {
    const i = Math.max(0, Math.min(rooms.length - 1, index + delta))
    frameDoor(rooms[i].id)
    setIndex(i)
  }
  return (
    <section
      id="rooms"
      className="gallery section"
      aria-labelledby="room-heading"
      data-stage={passage?.stage}
    >
      <div className="wrap">
        <div className="section-title">
          <div>
            <span className="eyebrow">
              <i className="rule" />
              Project gallery
            </span>
            <h2 id="room-heading">
              Choose a <em>room.</em>
            </h2>
          </div>
          <p>Open a door, or browse the project index below.</p>
        </div>
        <div className="gallery-stage">
          <div className="wall-light" />
          <div className="wall-base" />
          <div className="door-rail" ref={rail}>
            {rooms.map((room, i) => {
              const Mark = symbols[i]
              const open =
                passage?.door === room.id && ['return', 'open', 'enter'].includes(passage.stage)
              return (
                <a
                  key={room.id}
                  id={'door-' + room.id}
                  className={'door-link ' + room.material + (open ? ' is-open' : '')}
                  href={'/rooms/' + room.id}
                  aria-label={'Enter ' + room.name}
                  style={{ '--paint': room.color } as CSSProperties}
                >
                  <div className="door-frame">
                    <div className="door-interior">
                      <i />
                      <Mark size={28} strokeWidth={1} />
                    </div>
                    <div className="door-leaf">
                      <i className="door-trim" />
                      <span className="door-window">
                        <Mark strokeWidth={1} />
                      </span>
                      <span className="door-plate">0{i + 1}</span>
                      <span className="door-panels" />
                      <i className="door-knob" />
                    </div>
                  </div>
                  <div className="door-caption">
                    <span>{room.name}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </a>
              )
            })}
          </div>
        </div>
        <div className="gallery-controls">
          <button
            className="text-link index-toggle"
            aria-expanded={list}
            aria-controls="work-index"
            onClick={() => setList(!list)}
          >
            Project index <ChevronDown className={list ? 'rotated' : ''} size={16} />
          </button>
          <div className="rail-controls">
            <button aria-label="Previous door" onClick={() => nudge(-1)} disabled={index === 0}>
              <ArrowLeft size={17} />
            </button>
            <span>0{index + 1} / 05</span>
            <button
              aria-label="Next door"
              onClick={() => nudge(1)}
              disabled={index === rooms.length - 1}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
        {list && (
          <ol id="work-index" className="work-index">
            {projects.map((p, i) => (
              <li key={p.id}>
                <a href={projectHref(p)}>
                  <span className="micro">0{i + 1}</span>
                  <strong>{p.name}</strong>
                  <span>{p.category}</span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
