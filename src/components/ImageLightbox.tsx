import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CloseIcon } from './Icons'

const MIN_SCALE = 1
const MAX_SCALE = 8
const CLICK_ZOOM = 2.5
const WHEEL_STEP = 1.18
const KEY_STEP = 1.3
const PAN_STEP = 60
const DRAG_THRESHOLD = 4

type View = { scale: number; x: number; y: number }

type Props = {
  open: boolean
  onClose: () => void
  src: string
  alt: string
  /** Short human label for the dialog and toolbar, e.g. "COD order confirmation workflow diagram". */
  label: string
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}

type ClampOffset = (x: number, y: number, scale: number) => { x: number; y: number }

/**
 * Pure zoom step: scale to `next` while keeping the viewport point
 * (relX, relY — stage-centre relative) visually fixed under the pointer.
 */
function applyZoom(v: View, relX: number, relY: number, next: number, clampOffset: ClampOffset): View {
  const scale = clamp(next, MIN_SCALE, MAX_SCALE)
  if (scale === 1) return { scale: 1, x: 0, y: 0 }
  const factor = scale / v.scale
  return {
    scale,
    ...clampOffset(relX - (relX - v.x) * factor, relY - (relY - v.y) * factor, scale),
  }
}

/**
 * Zoomable image viewer for the project workflow diagrams.
 *
 * - wheel or pinch to zoom around the pointer
 * - drag, or the arrow keys, to pan while zoomed
 * - click the image to toggle between fit and a zoomed view
 * - Escape or the close button dismisses it without navigating, so the
 *   reader's place on the page is preserved
 *
 * The dialog takes focus when it opens and hands focus back to the trigger
 * when it closes; Tab is trapped inside while open.
 */
export function ImageLightbox({ open, onClose, src, alt, label }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [view, setView] = useState<View>({ scale: 1, x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)

  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number } | null>(null)
  const drag = useRef<{ id: number; startX: number; startY: number; origX: number; origY: number; moved: boolean } | null>(null)
  const restoreFocus = useRef<HTMLElement | null>(null)

  const clampOffset = useCallback<ClampOffset>((x, y, scale) => {
    const img = imgRef.current
    if (!img || scale <= 1) return { x: 0, y: 0 }
    const maxX = ((scale - 1) * img.clientWidth) / 2 + 80
    const maxY = ((scale - 1) * img.clientHeight) / 2 + 80
    return { x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) }
  }, [])

  const zoomAt = useCallback((relX: number, relY: number, next: number) => {
    setView((v) => applyZoom(v, relX, relY, next, clampOffset))
  }, [clampOffset])

  const stageRel = useCallback((clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    return { x: clientX - (rect.left + rect.width / 2), y: clientY - (rect.top + rect.height / 2) }
  }, [])

  /* Reset the view, lock scrolling and take focus whenever it opens. */
  useEffect(() => {
    if (!open) return
    setView({ scale: 1, x: 0, y: 0 })
    pointers.current.clear()
    pinch.current = null
    drag.current = null
    setDragging(false)
    restoreFocus.current = (document.activeElement as HTMLElement) ?? null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      restoreFocus.current?.focus()
    }
  }, [open])

  /* Wheel zoom needs a non-passive listener so it can preventDefault. */
  useEffect(() => {
    const stage = stageRef.current
    if (!open || !stage) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const rel = stageRel(e.clientX, e.clientY)
      setView((v) => applyZoom(v, rel.x, rel.y, v.scale * (e.deltaY < 0 ? WHEEL_STEP : 1 / WHEEL_STEP), clampOffset))
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [open, clampOffset, stageRel])

  const onPointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) }
      drag.current = null
      setDragging(false)
    } else if (pointers.current.size === 1) {
      drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, origX: view.x, origY: view.y, moved: false }
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      if (pinch.current.dist > 0 && dist > 0) {
        const mid = stageRel((a.x + b.x) / 2, (a.y + b.y) / 2)
        const ratio = dist / pinch.current.dist
        pinch.current.dist = dist
        setView((v) => applyZoom(v, mid.x, mid.y, v.scale * ratio, clampOffset))
      }
      return
    }

    const d = drag.current
    if (d && d.id === e.pointerId) {
      const dx = e.clientX - d.startX
      const dy = e.clientY - d.startY
      if (!d.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        d.moved = true
        setDragging(true)
      }
      if (d.moved) {
        setView((v) => (v.scale <= 1 ? v : { scale: v.scale, ...clampOffset(d.origX + dx, d.origY + dy, v.scale) }))
      }
    }
  }

  const endPointer = (e: React.PointerEvent<HTMLImageElement>, allowClickZoom: boolean) => {
    const wasPinch = pinch.current !== null
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    const d = drag.current
    drag.current = null
    setDragging(false)
    if (!allowClickZoom || wasPinch || !d || d.id !== e.pointerId || d.moved) return
    // A clean click with no drag: toggle between fit and a zoomed view.
    const rel = stageRel(e.clientX, e.clientY)
    setView((v) => (v.scale > 1 ? { scale: 1, x: 0, y: 0 } : applyZoom(v, rel.x, rel.y, CLICK_ZOOM, clampOffset)))
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === '+' || e.key === '=') {
      e.preventDefault()
      zoomAt(0, 0, view.scale * KEY_STEP)
      return
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault()
      zoomAt(0, 0, view.scale / KEY_STEP)
      return
    }
    if (e.key === '0') {
      e.preventDefault()
      setView({ scale: 1, x: 0, y: 0 })
      return
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const dx = e.key === 'ArrowLeft' ? PAN_STEP : e.key === 'ArrowRight' ? -PAN_STEP : 0
      const dy = e.key === 'ArrowUp' ? PAN_STEP : e.key === 'ArrowDown' ? -PAN_STEP : 0
      setView((v) => (v.scale <= 1 ? v : { scale: v.scale, ...clampOffset(v.x + dx, v.y + dy, v.scale) }))
      return
    }
    if (e.key === 'Tab') {
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])')
      if (!nodes || nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  if (!open) return null

  const cursor = view.scale > 1 ? (dragging ? 'grabbing' : 'grab') : 'zoom-in'

  /* Rendered through a portal on <body>: an ancestor with a transform
     (for example a card hover lift) would otherwise turn the fixed
     overlay into an element trapped inside that ancestor. */
  return createPortal(
    <div
      className="lightbox"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${label} — zoomable viewer`}
        tabIndex={-1}
        ref={dialogRef}
        onKeyDown={onKeyDown}
      >
        <div className="lightbox__bar">
          <span className="lightbox__label mono">{label}</span>
          <div className="lightbox__controls">
            <button
              type="button"
              className="lightbox__btn"
              onClick={() => zoomAt(0, 0, view.scale / KEY_STEP)}
              disabled={view.scale <= MIN_SCALE}
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="lightbox__zoom mono" aria-live="polite">
              {Math.round(view.scale * 100)}%
            </span>
            <button
              type="button"
              className="lightbox__btn"
              onClick={() => zoomAt(0, 0, view.scale * KEY_STEP)}
              disabled={view.scale >= MAX_SCALE}
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              className="lightbox__btn lightbox__btn--text"
              onClick={() => setView({ scale: 1, x: 0, y: 0 })}
              disabled={view.scale === 1}
              aria-label="Reset zoom to fit"
            >
              1:1
            </button>
            <button type="button" className="lightbox__btn" onClick={onClose} aria-label="Close viewer">
              <CloseIcon width={15} height={15} />
            </button>
          </div>
        </div>

        <div className="lightbox__stage" ref={stageRef}>
          <img
            ref={imgRef}
            className="lightbox__img"
            src={src}
            alt={alt}
            draggable={false}
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, cursor }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={(e) => endPointer(e, true)}
            onPointerCancel={(e) => endPointer(e, false)}
          />
        </div>

        <p className="lightbox__hint mono">
          Scroll or pinch to zoom · drag to pan · click to zoom in and out · Esc to close
        </p>
      </div>
    </div>,
    document.body
  )
}