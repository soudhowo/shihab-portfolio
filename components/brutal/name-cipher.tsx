"use client"

import { useEffect, useRef, useState } from "react"

type Mode = {
  id: string
  label: string // shown on the tag
  cells: string[] // one cell per letter (or a single cell)
  cols: number
  rows: number
  font: number // cell font size as a fraction of the box width
  alphabet: string // characters used while scrambling
}

const code = (s: string) => [...s].map((c) => c.charCodeAt(0))

function buildModes(word: string): Mode[] {
  const n = code(word)
  return [
    { id: "bin", label: "Base 2 · Binary", cells: n.map((c) => c.toString(2).padStart(8, "0")), cols: 3, rows: 2, font: 0.054, alphabet: "01" },
    { id: "hex", label: "Base 16 · Hex", cells: n.map((c) => c.toString(16).toUpperCase()), cols: 6, rows: 1, font: 0.09, alphabet: "0123456789ABCDEF" },
    { id: "oct", label: "Base 8 · Octal", cells: n.map((c) => c.toString(8)), cols: 6, rows: 1, font: 0.074, alphabet: "01234567" },
    { id: "dec", label: "ASCII · Decimal", cells: n.map(String), cols: 6, rows: 1, font: 0.09, alphabet: "0123456789" },
    { id: "b64", label: "Base64", cells: [btoa(word)], cols: 1, rows: 1, font: 0.115, alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/" },
  ]
}

// A random encoding each time, never the same one twice in a row.
function pickRandom(count: number, previous: number) {
  if (count < 2) return 0
  if (previous < 0) return Math.floor(Math.random() * count)
  const i = Math.floor(Math.random() * (count - 1))
  return i >= previous ? i + 1 : i
}

const PLAIN_MS = 3600
const CODED_MS = 2400
const SCRAMBLE_MS = 420

// The surname flips between plain text and its encodings (binary, hex, octal, ASCII,
// Base64). Each switch scrambles the digits before they settle; a tag names the base.
// Hover pauses it, a click jumps to the next encoding.
export function NameCipher({ word, className = "" }: { word: string; className?: string }) {
  const modes = useRef(buildModes(word.toUpperCase())).current
  // -1 = plain text, otherwise an index into modes
  const [step, setStep] = useState(-1)
  const [shown, setShown] = useState<string[]>([])
  const [paused, setPaused] = useState(false)
  const reduced = useRef(false)
  const lastCoded = useRef(-1)
  const boxRef = useRef<HTMLSpanElement>(null)
  const [w, setW] = useState(0)

  // Encoded text is sized from the box width, measured here.
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.offsetWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  // Alternate plain → random encoding → plain → random encoding, so the name keeps coming back.
  // Keep side effects out of the state updater (React may run updaters twice).
  const next = () => {
    if (step !== -1) return setStep(-1)
    lastCoded.current = pickRandom(modes.length, lastCoded.current)
    setStep(lastCoded.current)
  }

  useEffect(() => {
    if (paused) return
    const t = setTimeout(next, step === -1 ? PLAIN_MS : CODED_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, paused])

  // Scramble the new cells, then settle each one left to right.
  useEffect(() => {
    if (step === -1) return
    const m = modes[step]
    if (reduced.current) {
      setShown(m.cells)
      return
    }
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = now - start
      const out = m.cells.map((cell, i) => {
        const settleAt = SCRAMBLE_MS * (0.4 + (0.6 * i) / Math.max(1, m.cells.length - 1))
        if (t >= settleAt) return cell
        return [...cell].map(() => m.alphabet[Math.floor(Math.random() * m.alphabet.length)]).join("")
      })
      setShown(out)
      if (t < SCRAMBLE_MS) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [step, modes])

  const mode = step === -1 ? null : modes[step]

  return (
    <span
      className={`relative inline-block cursor-pointer select-none ${className}`}
      ref={boxRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onClick={() => {
        lastCoded.current = pickRandom(modes.length, lastCoded.current)
        setStep(lastCoded.current)
      }}
      title="Click to decode me differently"
    >
      {/* The plain word always sets the box size, so nothing around it jumps. */}
      <span className={mode ? "invisible" : undefined}>{word}</span>
      <span className="sr-only">{mode ? `(${word})` : ""}</span>

      {mode && (
        <span
          aria-hidden
          className="absolute inset-0 grid place-content-center font-mono font-bold normal-case tracking-tight"
          style={{
            gridTemplateColumns: `repeat(${mode.cols}, auto)`,
            fontSize: w * mode.font,
            lineHeight: 1.05,
            columnGap: w * 0.022,
            rowGap: w * 0.012,
          }}
        >
          {(shown.length === mode.cells.length ? shown : mode.cells).map((c, i) => (
            <span key={i} className="text-center">
              {c}
            </span>
          ))}
        </span>
      )}

      {/* Base tag */}
      <span
        aria-hidden
        className={`nb-label pointer-events-none absolute -bottom-5 right-3 rotate-3 whitespace-nowrap border-[3px] border-ink bg-amber px-2 py-1 text-[10px] text-ink shadow-[3px_3px_0_0_#111] transition-all duration-200 sm:text-sm ${
          mode ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {mode?.label ?? "Plain text"}
      </span>
    </span>
  )
}
