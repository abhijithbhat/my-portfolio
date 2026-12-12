import { useRef, useState } from 'react'
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { Project } from './data/portfolio'

export function ProjectImage({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [zoomed, setZoomed] = useState(false)
  const Zoom = zoomed ? ZoomOut : ZoomIn
  return (
    <figure className="product-shot">
      <button
        className="image-frame"
        ref={trigger}
        aria-haspopup="dialog"
        aria-label={'Enlarge ' + project.name + ' image'}
        onClick={() => dialog.current?.showModal()}
      >
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <span>
          <Maximize2 size={14} /> Enlarge
        </span>
      </button>
      <figcaption>{project.figure}</figcaption>
      <dialog
        className="image-dialog"
        aria-label={project.name + ' image viewer'}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onClose={() => {
          setZoomed(false)
          trigger.current?.focus({ preventScroll: true })
        }}
      >
        <div className="dialog-head">
          <strong>{project.name}</strong>
          <button
            aria-label={zoomed ? 'Fit image' : 'Zoom in'}
            title={zoomed ? 'Fit image' : 'Zoom in'}
            onClick={() => {
              setZoomed(!zoomed)
              viewport.current?.scrollTo(0, 0)
              if (!zoomed) viewport.current?.focus({ preventScroll: true })
            }}
          >
            <Zoom size={20} />
          </button>
          <button aria-label="Close image" onClick={() => dialog.current?.close()}>
            <X size={21} />
          </button>
        </div>
        <div
          className="image-viewport"
          data-zoomed={zoomed || undefined}
          ref={viewport}
          tabIndex={zoomed ? 0 : -1}
          role="region"
          aria-label={zoomed ? 'Enlarged image. Scroll or use arrow keys to pan.' : 'Full image'}
          onPointerDown={(e) => {
            if (zoomed && e.pointerType === 'mouse' && e.button === 0)
              e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (
              zoomed &&
              e.pointerType === 'mouse' &&
              e.currentTarget.hasPointerCapture(e.pointerId)
            )
              e.currentTarget.scrollBy(-e.movementX, -e.movementY)
          }}
        >
          <img src={project.image} alt={project.imageAlt} loading="lazy" draggable={false} />
        </div>
      </dialog>
    </figure>
  )
}
