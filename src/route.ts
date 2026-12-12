import { roomById, type RoomId } from './data/portfolio'

export type Page =
  | { kind: 'home' | 'cv' | 'missing'; anchor: string }
  | { kind: 'room'; room: RoomId; anchor: string }
export function readPage(url: URL): Page {
  const path = url.pathname.replace(/\/+$/, '') || '/'
  let anchor = ''
  try {
    anchor = decodeURIComponent(url.hash.slice(1))
  } catch {
    /* Use the page top for an invalid fragment. */
  }
  if (path === '/' || path === '/home') return { kind: 'home', anchor }
  if (path === '/cv') return { kind: 'cv', anchor }
  const room = roomById(path.match(/^\/rooms\/([^/]+)$/)?.[1])
  return room ? { kind: 'room', room: room.id, anchor } : { kind: 'missing', anchor }
}
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export function showAnchor(anchor: string, smooth = false) {
  const behavior = smooth && !reducedMotion() ? 'smooth' : 'instant'
  if (anchor && anchor !== 'top') {
    const node = document.getElementById(anchor)
    if (node) {
      node.scrollIntoView({ behavior, block: 'start' })
      return
    }
  }
  window.scrollTo({ top: 0, behavior })
}

export function doorScrollLeft(door: HTMLElement) {
  const rail = door.parentElement!
  const center = door.offsetLeft - (rail.clientWidth - door.offsetWidth) / 2
  return Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, center))
}

// Two history entries can share a URL but have different scroll and gallery positions.
export function captureVisit(link: Element | null = document.activeElement) {
  return {
    y: window.scrollY,
    door: document.querySelector('.door-link[data-centered]')?.id,
    indexOpen: !!document.getElementById('work-index'),
    evidenceOpen: !!document.querySelector('.evidence[open]'),
    focus: Array.from(document.links).findIndex((a) => a === link),
  }
}

export type Visit = ReturnType<typeof captureVisit>

export function centerDoor(id: string) {
  const door = document.getElementById(id)
  if (door) door.parentElement!.scrollLeft = doorScrollLeft(door)
}

export function restoreVisit(visit: Visit) {
  if (visit.door) centerDoor(visit.door)
  const evidence = document.querySelector<HTMLDetailsElement>('.evidence')
  if (evidence) evidence.open = visit.evidenceOpen
  window.scrollTo({ top: visit.y, behavior: 'instant' })
  const link = document.links[visit.focus]
  if (link?.getClientRects().length) link.focus({ preventScroll: true })
  else if (link?.closest('.nav'))
    document.querySelector<HTMLElement>('.menu-toggle')?.focus({ preventScroll: true })
}
