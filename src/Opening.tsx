import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { rooms } from './data/portfolio'
import { reducedMotion } from './route'

export function Opening({ onFinish }: { onFinish: () => void }) {
  const number = useRef<HTMLSpanElement>(null)
  const [splitting, setSplitting] = useState(false)
  useEffect(() => {
    if (reducedMotion()) {
      onFinish()
      return
    }
    const start = performance.now()
    let raf = 0
    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(100, Math.floor(elapsed / 13))
      if (number.current) number.current.textContent = String(progress).padStart(3, '0')
      if (elapsed >= 1340) setSplitting(true)
      if (elapsed >= 2110) onFinish()
      else raf = requestAnimationFrame(tick)
    }
    const skip = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onFinish()
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('keydown', skip)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', skip)
    }
  }, [onFinish])
  return (
    <div
      className={'opening' + (splitting ? ' splitting' : '')}
      role="dialog"
      aria-label="Portfolio introduction"
    >
      <div className="opening-bg" />
      <div className="open-top">
        <span>Abhijith M Bhat</span>
        <button onClick={onFinish}>
          Skip intro <ArrowRight size={14} />
        </button>
      </div>
      <div className="band-stack" aria-hidden="true">
        {rooms.map((room, i) => (
          <div className={'band band-' + i} key={room.id} style={{ backgroundColor: room.color }}>
            <span>0{i + 1}</span>
            {room.name}
            <ArrowUpRight size={16} />
          </div>
        ))}
      </div>
      <div className="open-counter" aria-hidden="true">
        <span className="micro">Opening the portfolio</span>
        <span ref={number}>000</span>
      </div>
    </div>
  )
}
