import { roomById, type RoomId } from './data/portfolio'

export type Page =
  | { kind: 'home' | 'cv' | 'missing'; anchor: string }
  | { kind: 'room'; room: RoomId; anchor: string }
export type Passage = {
  stage: 'cover' | 'return' | 'close' | 'choose' | 'open' | 'enter' | 'reveal'
  door: RoomId
}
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
export function frame() {
  return new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  )
}

export function frameDoor(id: RoomId) {
  const rail = document.querySelector<HTMLElement>('.door-rail')
  const door = document.getElementById('door-' + id)
  const wall = rail?.parentElement
  if (!rail || !door || !wall || !wall.offsetParent) return
  if (rail.scrollWidth > rail.clientWidth + 2)
    rail.scrollLeft = door.offsetLeft - (rail.clientWidth - door.offsetWidth) / 2
  const x = rail.offsetLeft + door.offsetLeft - rail.scrollLeft + door.offsetWidth / 2
  const y = rail.offsetTop + door.offsetTop + door.offsetHeight * 0.42
  const base = wall.offsetParent.getBoundingClientRect()
  const left = base.left + wall.offsetLeft,
    top = base.top + wall.offsetTop
  wall.style.setProperty('--door-x', x + 'px')
  wall.style.setProperty('--door-y', y + 'px')
  wall.style.setProperty('--camera-dx', window.innerWidth / 2 - left - x + 'px')
  wall.style.setProperty(
    '--camera-dy',
    (window.innerHeight + (document.querySelector('header')?.offsetHeight ?? 0)) / 2 -
      top -
      y +
      'px',
  )
  wall.style.setProperty(
    '--camera-zoom',
    String(
      Math.max(window.innerWidth / door.offsetWidth, window.innerHeight / door.offsetHeight) * 1.38,
    ),
  )
}
