import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  FileText,
  Fingerprint,
  FolderGit2,
  Code2,
  Mail,
  Maximize2,
  MoveUpRight,
  X,
} from 'lucide-react'
import {
  certificates,
  cvFile,
  email,
  github,
  linkedIn,
  projectHref,
  projects,
  rooms,
  type Project,
  type Room,
} from './data/portfolio'
import { Evidence } from './Evidence'
import { NewTabLink } from './NewTabLink'
import { Practice } from './Practice'
import { ProjectImage } from './ProjectImage'
import { MatchingExample } from './MatchingExample'
import { RoomInlay } from './RoomInlay'

type ArticleProps = { project: Project; position: number; total: number }

function ProjectArticle({ project: p, position, total }: ArticleProps) {
  const [note, setNote] = useState(0)
  const tabs = ['My role', 'Design choice']
  return (
    <article id={p.id} className="project-article">
      <div className="project-top">
        <span className="eyebrow">
          <i className="rule" />
          {p.category}
        </span>
        <span className="project-number">
          <span className="sr-only">
            Project {position} of {total}
          </span>
          <span aria-hidden="true">
            {String(position).padStart(2, '0')}
            <small> / {String(total).padStart(2, '0')}</small>
          </span>
        </span>
        <h2>{p.name}</h2>
        <p className="project-result">{p.result}</p>
      </div>
      <div className="project-layout">
        <ProjectImage project={p} />
        <div className="project-info">
          <h3>{p.headline}</h3>
          <p>{p.problem}</p>
          <ul className="tags" aria-label="Project technologies">
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="notes">
            <div role="group" aria-label={p.name + ' build notes'}>
              {tabs.map((t, i) => (
                <button key={t} aria-pressed={note === i} onClick={() => setNote(i)}>
                  {t}
                </button>
              ))}
            </div>
            <p aria-live="polite">{note === 0 ? p.role : p.decision}</p>
          </div>
          <div className="project-links">
            {p.id === 'amazon-ml' && (
              <a className="text-link" href="#matching-example">
                Try the example <ArrowDown size={15} />
              </a>
            )}
            <NewTabLink className="text-link" href={p.repo}>
              <Code2 size={15} /> Source code <ArrowUpRight size={14} />
            </NewTabLink>
            {p.demo && (
              <NewTabLink className="text-link" href={p.demo}>
                <span>
                  Live site <small>{new URL(p.demo).hostname}</small>
                </span>
                <ArrowUpRight size={14} />
              </NewTabLink>
            )}
            {p.eventWebsite && (
              <NewTabLink className="text-link" href={p.eventWebsite}>
                <span>
                  Competition website <small>{new URL(p.eventWebsite).hostname}</small>
                </span>
                <ArrowUpRight size={14} />
              </NewTabLink>
            )}
          </div>
        </div>
      </div>
      {p.id === 'regbrain' && <Evidence repo={p.repo} />}
      {p.id === 'amazon-ml' && <MatchingExample repo={p.repo} />}
    </article>
  )
}

function Certificates() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const open = selected !== null
  useEffect(() => {
    if (!open) return
    const el = dialog.current
    el?.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      el?.close()
      document.body.style.overflow = old
    }
  }, [open])
  const cert = selected === null ? null : certificates[selected]
  function change(n: number) {
    setSelected((i) => (i === null ? i : (i + n + certificates.length) % certificates.length))
  }
  return (
    <>
      <div className="sub-heading">
        <span className="eyebrow">
          <i className="rule" />
          Event archive
        </span>
        <h2>
          Certificates &amp; <em>field notes.</em>
        </h2>
      </div>
      <div className="certificate-grid">
        {certificates.map((c, i) => (
          <button
            id={c.id}
            className="certificate"
            key={c.id}
            onClick={() => setSelected(i)}
            aria-label={'View certificate for ' + c.title}
          >
            <span className="cert-thumb">
              <img src={'/certificates/' + c.id + '.webp'} alt="" loading="lazy" />
            </span>
            <span className="cert-meta micro">{c.date}</span>
            <strong>{c.title}</strong>
            <span>{c.result}</span>
            <Maximize2 size={15} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="upcoming">
        <span className="eyebrow">
          <i className="signal" />
          In preparation
        </span>
        <h3>IIT Hackathon</h3>
        <p>
          I’m preparing for this event. I’ll add my project, certificate and result here after the
          hackathon.
        </p>
      </div>
      {cert && (
        <dialog
          ref={dialog}
          className="cert-dialog"
          aria-labelledby="cert-title"
          onCancel={() => setSelected(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault()
              change(-1)
            }
            if (e.key === 'ArrowRight') {
              e.preventDefault()
              change(1)
            }
          }}
        >
          <div className="dialog-content">
            <div className="dialog-head">
              <span className="micro">{cert.issuer}</span>
              <button aria-label="Close certificate" onClick={() => setSelected(null)} autoFocus>
                <X size={21} />
              </button>
            </div>
            <img
              className="cert-large"
              src={
                '/certificates/' + cert.id + (cert.extension === 'jpeg' ? '.jpeg' : '-large.webp')
              }
              alt={cert.title + ' certificate for Abhijith'}
            />
            <h3 id="cert-title">{cert.title}</h3>
            <p>{cert.detail}</p>
            <div className="dialog-actions">
              <NewTabLink
                className="text-link"
                href={'/certificates/' + cert.id + '.' + cert.extension}
              >
                Open original <ExternalLink size={15} />
              </NewTabLink>
              <div>
                <button aria-label="Previous certificate" onClick={() => change(-1)}>
                  <ArrowLeft size={17} />
                </button>
                <button aria-label="Next certificate" onClick={() => change(1)}>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}

const buildCrewListing = import.meta.env.VITE_BUILDCREW_PLAY_URL?.trim()
function Apps() {
  return (
    <article className="app-feature">
      <div className="app-description">
        <span className="eyebrow">
          <i className="signal" />
          {buildCrewListing ? 'Available on Google Play' : 'Preparing for Google Play'}
        </span>
        <h2>
          Build<em>Crew.</em>
        </h2>
        <p className="lead">A contribution passport for student teams.</p>
        <p>
          When a group project is finished, it can be hard to show who did what. BuildCrew lets
          teammates record work, attach evidence and confirm each other’s contributions.
        </p>
        <ul className="tags">
          <li>Flutter</li>
          <li>FastAPI</li>
          <li>Supabase</li>
        </ul>
        {buildCrewListing && (
          <NewTabLink className="btn primary" href={buildCrewListing}>
            Get it on Google Play <ArrowUpRight size={16} />
          </NewTabLink>
        )}
      </div>
      <div className="app-display">
        <div className="passport">
          <div className="passport-head">
            <img src="/media/buildcrew.webp" alt="BuildCrew icon" />
            <span>BuildCrew</span>
            <Fingerprint size={22} />
          </div>
          <div className="passport-body">
            <span className="micro">Product walkthrough</span>
            <h3>
              Contribution
              <br />
              <em>passport.</em>
            </h3>
            <ol>
              {[
                { Icon: FolderGit2, label: 'Record the work' },
                { Icon: Check, label: 'Confirm with a teammate' },
                { Icon: MoveUpRight, label: 'Share your passport' },
              ].map(({ Icon, label }) => (
                <li key={label}>
                  <Icon size={17} />
                  {label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  )
}

export function RoomPage({ room }: { room: Room }) {
  const roomProjects = projects.filter((p) => p.room === room.id)
  return (
    <main
      id="main-content"
      className="room-page"
      style={{ '--room-color': room.color } as CSSProperties}
    >
      <div className="room-head">
        <RoomInlay material={room.material} />
        <div className="wrap">
          <a className="text-link back" href="/#rooms">
            <ArrowLeft size={15} /> Back to the rooms
          </a>
          <div className="room-title">
            <div>
              <span className="eyebrow">
                <i className="room-swatch" />
                Room 0{rooms.indexOf(room) + 1} · {room.remark}
              </span>
              <h1>
                {room.name.slice(0, room.name.lastIndexOf(' ') + 1)}
                <em>{room.name.slice(room.name.lastIndexOf(' ') + 1)}.</em>
              </h1>
            </div>
            <p>{room.description}</p>
          </div>
          {roomProjects.length > 1 && (
            <div className="contents-nav" aria-label="Projects in this room">
              {roomProjects.map((p) => (
                <a href={projectHref(p)} key={p.id}>
                  {p.name}
                  <ArrowDown size={13} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="room-body wrap">
        {roomProjects.map((p, i) => (
          <ProjectArticle key={p.id} project={p} position={i + 1} total={roomProjects.length} />
        ))}
        {room.id === 'apps' && <Apps />}
        {room.id === 'hackathons' && <Certificates />}
        {room.id === 'coding-practice' && <Practice />}
      </div>
    </main>
  )
}
export function CvPage() {
  return (
    <main id="main-content" className="cv-page wrap">
      <a className="text-link back" href="/">
        <ArrowLeft size={15} /> Home
      </a>
      <div className="cv-heading">
        <div>
          <span className="eyebrow">
            <i className="rule" />
            Curriculum vitae
          </span>
          <h1>
            Abhijith <em>M Bhat.</em>
          </h1>
          <p>AI &amp; ML engineering student · Mangaluru, India</p>
          <div className="cv-contact">
            <NewTabLink className="text-link" href="https://abhijith.runs-on.dev/">
              abhijith.runs-on.dev <ArrowUpRight size={14} aria-hidden="true" />
            </NewTabLink>
            <NewTabLink className="text-link" href={github}>
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </NewTabLink>
            <NewTabLink className="text-link" href={linkedIn}>
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </NewTabLink>
            <a className="text-link" href={'mailto:' + email}>
              <Mail size={15} aria-hidden="true" /> {email}
            </a>
          </div>
        </div>
        <div className="cv-actions">
          <NewTabLink href={cvFile} className="btn primary">
            <FileText size={16} /> Open CV PDF <ArrowUpRight size={15} />
          </NewTabLink>
          <a className="text-link" href={cvFile} download>
            <Download size={15} /> Download CV
          </a>
        </div>
      </div>
      <div className="cv-grid">
        <div className="cv-facts">
          <section>
            <span className="eyebrow">
              <BookOpen size={15} /> Education
            </span>
            <h2>B.E. in Artificial Intelligence &amp; Machine Learning</h2>
            <p>
              AJ Institute of Engineering &amp; Technology, Mangaluru · Visvesvaraya Technological
              University
            </p>
            <strong>8.7 / 10 CGPA</strong>
            <div className="cv-certifications">
              <h3>Certifications</h3>
              <ul>
                <li>
                  Agentic AI Certified Foundations Associate
                  <small>
                    Oracle University · <time dateTime="2026-12">December 2026</time>
                  </small>
                </li>
                <li>IBM AI Fundamentals</li>
              </ul>
            </div>
          </section>
          <section>
            <h2>Tools I build with</h2>
            <ul className="tags">
              {['Python', 'Flutter', 'FastAPI', 'SQL', 'React', 'Git', 'AWS', 'Qdrant'].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="cv-facts">
          <Practice compact />
          <section>
            <h2>Selected builds</h2>
            <div className="cv-builds">
              {projects.map((p) => (
                <a href={projectHref(p)} key={p.id}>
                  {p.name}
                  <ArrowRight size={15} />
                </a>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  )
}
