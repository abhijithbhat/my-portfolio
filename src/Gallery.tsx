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
import { certificates, rooms, projects, projectHref, type RoomId } from './data/portfolio'
import { doorScrollLeft, reducedMotion } from './route'

const symbols = [Orbit, GitPullRequest, Smartphone, Trophy, Layers3]
const contents: Record<RoomId, string[]> = {
  'ai-systems': projects.filter((p) => p.room === 'ai-systems').map((p) => p.name),
  'developer-tools': ['CoinFlip', 'Replaying flaky tests', 'Verifying proposed fixes'],
  apps: ['BuildCrew', 'Contribution logs and evidence', 'Teammate confirmations'],
  hackathons: [
    'PromptWars · Top 50 in Challenge 4',
    'Hackatopia · Top 8 team',
    certificates.length + ' event certificates',
  ],
  'coding-practice': [
    'LeetCode solves by difficulty',
    '16 weeks of submission activity',
    'Active days and badges',
  ],
}

export function Gallery() {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [list, setList] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const selected = hovered ?? focused
  const previewIndex = selected ?? index
  const preview = rooms[previewIndex]
  const detailsColumn = previewIndex < 2 ? previewIndex + 2 : previewIndex - 1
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
    const resize = new ResizeObserver(update)
    resize.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      resize.disconnect()
    }
  }, [])
  useEffect(() => {
    if (selected === null) return
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHovered(null)
        setFocused(null)
      }
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [selected])
  const nudge = (delta: number) => {
    const i = Math.max(0, Math.min(rooms.length - 1, index + delta))
    const door = document.getElementById('door-' + rooms[i].id)
    if (door)
      rail.current?.scrollTo({
        left: doorScrollLeft(door),
        behavior: reducedMotion() ? 'instant' : 'smooth',
      })
  }
  return (
    <section id="rooms" className="gallery section" aria-labelledby="room-heading">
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
        <div
          className="gallery-exhibit"
          data-previewing={selected !== null || undefined}
          onPointerLeave={() => setHovered(null)}
        >
          <div className="gallery-stage">
            <div className="gallery-wall" aria-hidden="true" />
            <div className="gallery-floor" aria-hidden="true" />
            <div
              className="door-rail"
              ref={rail}
              onPointerDown={(e) => {
                if (e.pointerType === 'touch') {
                  setHovered(null)
                  setFocused(null)
                }
              }}
            >
              {rooms.map((room, i) => {
                const Mark = symbols[i]
                return (
                  <a
                    key={room.id}
                    id={'door-' + room.id}
                    className="door-link"
                    href={'/rooms/' + room.id}
                    aria-label={'Enter ' + room.name}
                    aria-description={contents[room.id].join('. ')}
                    data-preview-door={selected === i || undefined}
                    data-centered={index === i || undefined}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') setHovered(i)
                    }}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(':focus-visible')) {
                        setHovered(null)
                        setFocused(i)
                      }
                    }}
                    onBlur={() => setFocused(null)}
                  >
                    <div className="door-bay" aria-hidden="true">
                      <i className="picture-light" />
                      <div
                        className="door-frame"
                        style={
                          {
                            '--paint': room.color,
                            '--grain-position': i * 25 + '%',
                          } as CSSProperties
                        }
                      >
                        <div className="door-interior">
                          <span>
                            <Mark size={23} strokeWidth={1.15} />
                          </span>
                        </div>
                        <div className="door-leaf">
                          <i className="door-pull" />
                        </div>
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
          <div className="room-preview-layer" aria-hidden="true">
            <div
              key={preview.id}
              className="room-preview"
              style={{ gridColumn: detailsColumn + ' / span 2' }}
            >
              <span className="room-remark">{preview.remark}</span>
              <h3>{preview.name}</h3>
              <ul>
                {contents[preview.id].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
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
