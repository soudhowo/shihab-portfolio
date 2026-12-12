"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, Shuffle, X } from "lucide-react"
import type { Photo } from "@/lib/life-stories"

// Deterministic "random" tilt so server and client render the same thing.
const tiltFor = (seed: number) => ((seed * 37) % 13) - 6

type Item = { thumb: string; full: string; caption: string; position?: string; isGif?: boolean }

export function PolaroidWall({ photos, gif, storyTitle }: { photos: Photo[]; gif?: { src: string; caption: string }; storyTitle: string }) {
  const items: Item[] = photos.map((p) => ({
    thumb: `/img/thumb/${p.name}.webp`,
    full: `/img/full/${p.name}.webp`,
    caption: p.caption,
    position: p.position,
  }))
  if (gif) items.splice(Math.min(2, items.length), 0, { thumb: gif.src, full: gif.src, caption: gif.caption, isGif: true })

  const [seed, setSeed] = useState(0)
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4">
        <span className="nb-label opacity-70">
          {items.length} snapshots · tap one to open
        </span>
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="nb-btn bg-surface px-3 py-2 text-surface-fg">
          <Shuffle className="h-4 w-4" /> Shuffle
        </button>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-10">
        {items.map((item, i) => {
          const tilt = tiltFor(i + 1 + seed * 5)
          return (
            <li key={item.thumb} className="flex justify-center">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${item.caption}`}
                className="nb-focus group relative w-full max-w-[16rem] border-[3px] border-ink bg-white p-2 pb-12 text-left shadow-[6px_6px_0_0_#111] transition-[transform,box-shadow] duration-300 ease-out hover:z-10 hover:shadow-[12px_12px_0_0_#111] sm:p-3 sm:pb-14"
                style={{ transform: `rotate(${tilt}deg)` }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg) scale(1.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${tilt}deg)`)}
              >
                <span
                  aria-hidden
                  className="absolute -top-4 left-1/2 z-10 h-7 w-20 -translate-x-1/2 border border-ink/10 bg-khaki/85"
                  style={{ transform: `translateX(-50%) rotate(${-tilt * 0.6}deg)` }}
                />
                <span className="relative block aspect-square overflow-hidden border-2 border-ink bg-charcoal">
                  <img
                    src={item.thumb}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    style={{ objectPosition: item.position ?? "center" }}
                  />
                  {item.isGif ? (
                    <span className="nb-label absolute right-2 top-2 border-2 border-ink bg-coral px-1.5 py-0.5 text-ink">● Live</span>
                  ) : null}
                </span>
                <span className="absolute bottom-2 left-2 right-2 truncate text-center font-hand text-lg leading-tight text-ink sm:bottom-3 sm:text-2xl">
                  {item.caption}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {open !== null ? <Lightbox items={items} start={open} onClose={() => setOpen(null)} storyTitle={storyTitle} /> : null}
    </div>
  )
}

function Lightbox({ items, start, onClose, storyTitle }: { items: Item[]; start: number; onClose: () => void; storyTitle: string }) {
  const [index, setIndex] = useState(start)
  const [playing, setPlaying] = useState(false)
  const touchX = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + items.length) % items.length), [items.length])

  useEffect(() => {
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
      if (e.key === " ") {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [go, onClose])

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => go(1), 3000)
    return () => clearInterval(t)
  }, [playing, go])

  const item = items[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${storyTitle} photos`}
      className="nb-dots fixed inset-0 z-[80] flex flex-col bg-charcoal/95 text-cream [--dots:rgba(240,230,140,0.12)]"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between p-4 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <span className="nb-label border-2 border-ink bg-khaki px-2 py-1 text-ink">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <div className="flex gap-3 [--shadow:#111]">
          <button type="button" onClick={() => setPlaying((p) => !p)} className="nb-btn bg-khaki px-3 py-2 text-ink" aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span className="hidden sm:inline">{playing ? "Pause" : "Slideshow"}</span>
          </button>
          <button ref={closeRef} type="button" onClick={onClose} className="nb-btn bg-coral px-3 py-2 text-ink" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-20">
        <figure
          key={item.full}
          className="relative flex max-h-full flex-col border-[3px] border-ink bg-white p-3 pb-16 shadow-[12px_12px_0_0_#111] animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={item.full} alt={item.caption} className="max-h-[calc(100vh-14rem)] max-w-full border-2 border-ink object-contain" />
          <figcaption className="absolute bottom-3 left-0 right-0 text-center font-hand text-2xl text-ink sm:text-3xl">{item.caption}</figcaption>
        </figure>

        <div className="[--shadow:#111]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              go(-1)
            }}
            className="nb-btn absolute left-2 top-1/2 -translate-y-1/2 bg-khaki px-3 py-3 text-ink sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              go(1)
            }}
            className="nb-btn absolute right-2 top-1/2 -translate-y-1/2 bg-khaki px-3 py-3 text-ink sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
