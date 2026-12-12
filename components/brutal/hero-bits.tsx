"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

/* ── Typing headline ─────────────────────────────── */
export function TypeRotator({ words, className = "" }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const word = words[index]
    let delay = deleting ? 45 : 85
    if (!deleting && text === word) delay = 1600
    if (deleting && text === "") delay = 250

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === "") {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words])

  return (
    <span className={className} aria-label={words.join(", ")}>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="nb-caret ml-0.5 inline-block w-[0.08em] bg-current align-[-0.1em]" style={{ height: "1em" }} />
    </span>
  )
}

/* ── Draggable sticker ───────────────────────────── */
type StickerProps = {
  children: ReactNode
  className?: string
  rotate?: number
  style?: React.CSSProperties
}

export function DraggableSticker({ children, className = "", rotate = -6, style }: StickerProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const start = useRef({ x: 0, y: 0, px: 0, py: 0 })

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }
    setDragging(true)
  }
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setPos({ x: start.current.px + e.clientX - start.current.x, y: start.current.py + e.clientY - start.current.y })
  }
  const onUp = () => setDragging(false)

  return (
    <div
      role="img"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className={`absolute z-20 cursor-grab touch-none select-none border-[3px] border-ink px-3 py-2 font-mono text-xs font-bold uppercase text-ink shadow-[4px_4px_0_0_#111] sm:text-sm ${
        dragging ? "cursor-grabbing" : "nb-wobble"
      } ${className}`}
      style={{
        ...style,
        ["--r" as string]: `${rotate}deg`,
        transform: `translate(${pos.x}px, ${pos.y}px) rotate(${dragging ? rotate + 4 : rotate}deg) scale(${dragging ? 1.12 : 1})`,
        transition: dragging ? "none" : "transform 0.2s",
      }}
    >
      {children}
    </div>
  )
}

/* ── Kick the ball easter egg ────────────────────── */
export function KickBall() {
  const [kicks, setKicks] = useState(0)
  const [flying, setFlying] = useState(false)
  const [burst, setBurst] = useState<string | null>(null)

  const kick = () => {
    if (flying) return
    const next = kicks + 1
    setKicks(next)
    setFlying(true)
    setBurst(next % 3 === 0 ? "HAT-TRICK!" : "GOAL!")
    setTimeout(() => setFlying(false), 1100)
    setTimeout(() => setBurst(null), 1400)
  }

  return (
    <>
      <button
        type="button"
        onClick={kick}
        className="nb-focus group inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider"
        aria-label="Kick the ball"
      >
        <span
          className="inline-block text-4xl"
          style={
            flying
              ? ({
                  animation: "nb-kick 1.1s cubic-bezier(.2,.7,.4,1) forwards",
                  ["--kx" as string]: "40vw",
                  ["--ky" as string]: "-30vh",
                  ["--kx2" as string]: "80vw",
                } as React.CSSProperties)
              : undefined
          }
        >
          ⚽
        </span>
        <span className="border-b-2 border-dashed border-current opacity-70 transition-opacity group-hover:opacity-100">
          {kicks === 0 ? "Go on, kick it" : `${kicks} goal${kicks > 1 ? "s" : ""} scored`}
        </span>
      </button>
      {burst ? (
        <div
          aria-live="polite"
          className="pointer-events-none fixed left-1/2 top-1/2 z-[70] border-4 border-ink bg-coral px-8 py-4 font-display text-6xl text-ink shadow-[10px_10px_0_0_#111] sm:text-8xl"
          style={{ animation: "nb-goal 1.4s ease forwards" }}
        >
          {burst}
        </div>
      ) : null}
    </>
  )
}
