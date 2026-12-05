import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { milestones, email, github, linkedIn, leetCode } from './data/portfolio'
import { reducedMotion } from './route'

export function Story() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const el = list.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      let chosen = 0
      Array.from(el.children).forEach((node, i) => {
        if (node.getBoundingClientRect().top < window.innerHeight * 0.52) chosen = i
      })
      setActive(chosen)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  const move = (i: number) =>
    list.current?.children[i]?.scrollIntoView({
      behavior: reducedMotion() ? 'instant' : 'smooth',
      block: 'center',
    })
  return (
    <section id="my-story" className="story section">
      <div className="story-grid wrap">
        <div className="story-side">
          <div className="dial-art" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="story-copy">
            <span className="eyebrow">
              <i className="rule" />
              My story
            </span>
            <h2>
              Let’s <em>rewind.</em>
            </h2>
            <div className="big-year">{milestones[active].year}</div>
            <div className="story-step">
              <span className="micro">{milestones[active].date}</span>
              <div>
                <button
                  aria-label="Previous milestone"
                  disabled={!active}
                  onClick={() => move(active - 1)}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  aria-label="Next milestone"
                  disabled={active === milestones.length - 1}
                  onClick={() => move(active + 1)}
                >
                  <ArrowDown size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <ol className="milestones" ref={list}>
          {milestones.map((m, i) => (
            <li key={m.title} className={active === i ? 'in-view' : ''}>
              <i />
              <span className="micro">{m.date}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <a href={m.href} className="text-link">
                Explore <ArrowUpRight size={14} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
export function Contact() {
  const [copied, setCopied] = useState(false)
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(reset.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      clearTimeout(reset.current)
      reset.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = 'mailto:' + email
    }
  }
  return (
    <footer id="contact" className="contact section">
      <div className="wrap">
        <span className="eyebrow">
          <i className="rule" />
          Contact
        </span>
        <div className="contact-row">
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <p>I’m open to internships in AI, machine learning and product engineering.</p>
        </div>
        <div className="email-row">
          <a href={'mailto:' + email}>
            <Mail size={21} />
            {email}
          </a>
          <button
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
            onClick={copy}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
          <span className="sr-only" role="status">
            {copied ? 'Email address copied' : ''}
          </span>
        </div>
        <div className="foot-links">
          <span>Abhijith M Bhat</span>
          <div>
            {[
              ['GitHub', github],
              ['LinkedIn', linkedIn],
              ['LeetCode', leetCode],
              ['View CV', '/cv'],
            ].map(([name, href]) => (
              <a key={name} href={href}>
                {name}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
          <a href="/#top" aria-label="Back to home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
