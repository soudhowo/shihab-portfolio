"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronDown, Music2, Pause, Play, SkipBack, SkipForward } from "lucide-react"
import { signaturePlaylist as playlist } from "@/lib/signature-track"

const PREF_KEY = "nb-music"
const API_SRC = "https://open.spotify.com/embed/iframe-api/v1"

type PlaybackUpdate = { data: { isPaused: boolean; position: number; duration: number } }
type SpotifyController = {
  play: () => void
  pause: () => void
  resume: () => void
  togglePlay: () => void
  seek: (seconds: number) => void
  loadUri: (uri: string) => void
  addListener: (event: string, cb: (e: PlaybackUpdate) => void) => void
  destroy: () => void
}
type SpotifyIFrameAPI = {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width?: string | number; height?: string | number },
    cb: (c: SpotifyController) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void
    __nbSpotifyApi?: SpotifyIFrameAPI
  }
}

function loadSpotifyApi(): Promise<SpotifyIFrameAPI> {
  if (window.__nbSpotifyApi) return Promise.resolve(window.__nbSpotifyApi)
  return new Promise((resolve) => {
    const prev = window.onSpotifyIframeApiReady
    window.onSpotifyIframeApiReady = (api) => {
      window.__nbSpotifyApi = api
      prev?.(api)
      resolve(api)
    }
    if (!document.querySelector(`script[src="${API_SRC}"]`)) {
      const s = document.createElement("script")
      s.src = API_SRC
      s.async = true
      document.body.appendChild(s)
    }
  })
}

// A spinning record in the corner that plays the signature track through Spotify's embed.
// Spotify's script loads only when the visitor first presses the record or opens the card.
// Whenever the embed exists it is visible in the "Now playing" card; closing the card stops
// the music. Visitors signed in to Spotify hear the full song, everyone else a 30s preview.
export function MusicPlayer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const ctrlRef = useRef<SpotifyController | null>(null)
  const loadingRef = useRef(false)
  const playWhenReadyRef = useRef(false)
  const startedRef = useRef(false)
  const [loaded, setLoaded] = useState(false) // embed requested
  const [ready, setReady] = useState(false) // embed ready to play
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const [nudge, setNudge] = useState(false)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const switchingRef = useRef(false)
  // A fresh random order on every visit. Shuffled after mount (not during render) so
  // the server and browser HTML match; nothing can play before the visitor clicks anyway.
  const [list, setList] = useState(playlist)
  const listRef = useRef(playlist)
  useEffect(() => {
    const shuffled = [...playlist]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    // Don't open with the same song as last visit.
    try {
      const last = localStorage.getItem("nb-last-first")
      if (shuffled.length > 1 && shuffled[0].spotifyId === last) shuffled.push(shuffled.shift()!)
      localStorage.setItem("nb-last-first", shuffled[0].spotifyId)
    } catch {}
    listRef.current = shuffled
    setList(shuffled)
  }, [])
  const track = list[index]
  const uriOf = (i: number) => `spotify:track:${listRef.current[i].spotifyId}`

  // Load track i into the embed and play it (used for auto-advance and skip buttons).
  const goTo = useCallback((i: number) => {
    const n = (i + listRef.current.length) % listRef.current.length
    indexRef.current = n
    setIndex(n)
    const c = ctrlRef.current
    if (!c) return
    switchingRef.current = true
    startedRef.current = true
    c.loadUri(uriOf(n))
    c.play()
    setTimeout(() => { switchingRef.current = false }, 2500)
  }, [])

  const ensureController = useCallback(() => {
    if (loadingRef.current) return
    loadingRef.current = true
    setLoaded(true)
    loadSpotifyApi().then((api) => {
      if (!mountRef.current) return
      api.createController(
        mountRef.current,
        { uri: uriOf(indexRef.current), width: "100%", height: 80 },
        (ctrl) => {
          ctrlRef.current = ctrl
          ctrl.addListener("ready", () => {
            setReady(true)
            if (playWhenReadyRef.current) {
              playWhenReadyRef.current = false
              startedRef.current = true
              ctrl.togglePlay()
            }
          })
          ctrl.addListener("playback_update", (e) => {
            const { isPaused, position, duration } = e.data
            // At the end of a song (or preview) the embed stops at position == duration
            // without reporting a pause, so check the position.
            const ended = duration > 0 && position >= duration - 500
            setPlaying(!isPaused && !ended)
            if (!isPaused && !ended) startedRef.current = true
            // Then play the next song; the list loops back to the first.
            if (startedRef.current && !switchingRef.current && ended) {
              if (listRef.current.length > 1) goTo(indexRef.current + 1)
              else {
                switchingRef.current = true
                ctrl.seek(0)
                ctrl.resume()
                setTimeout(() => { switchingRef.current = false }, 2500)
              }
            }
          })
        },
      )
    })
  }, [goTo])

  useEffect(() => () => ctrlRef.current?.destroy(), [])

  const savePref = (v: "on" | "off") => {
    try { sessionStorage.setItem(PREF_KEY, v) } catch {}
  }

  const toggle = useCallback(() => {
    setNudge(false)
    setOpen(true)
    const c = ctrlRef.current
    if (!c || !ready) {
      playWhenReadyRef.current = true
      savePref("on")
      ensureController()
      return
    }
    startedRef.current = !playing
    savePref(playing ? "off" : "on")
    c.togglePlay()
  }, [ready, playing, ensureController])

  const close = () => {
    if (playing) {
      startedRef.current = false
      ctrlRef.current?.pause()
      savePref("off")
    }
    playWhenReadyRef.current = false
    setOpen(false)
  }

  // Browsers never allow sound before the visitor interacts with the page, so the music
  // starts on their first click, tap or key press anywhere, on every visit. If they pause
  // it, it stays paused for the rest of that visit only (sessionStorage), so the next time
  // the site is opened the music starts again.
  useEffect(() => {
    let pref: string | null = null
    try { pref = sessionStorage.getItem(PREF_KEY) } catch {}
    if (pref === "off") return
    const start = (e: Event) => {
      cleanup()
      // A click on the record itself is handled by its own button.
      if ((e.target as Element | null)?.closest?.("[data-nb-player]")) return
      setNudge(false)
      playWhenReadyRef.current = true
      setOpen(true)
      ensureController()
    }
    const cleanup = () => {
      window.removeEventListener("pointerdown", start)
      window.removeEventListener("keydown", start)
    }
    window.addEventListener("pointerdown", start)
    window.addEventListener("keydown", start)
    const t = setTimeout(() => setNudge(true), 2500)
    const h = setTimeout(() => setNudge(false), 11000)
    return () => { cleanup(); clearTimeout(t); clearTimeout(h) }
  }, [ensureController])

  // The card is open whenever the embed exists and is in use; when collapsed and paused it
  // stays mounted (so the next press is instant) but only as an empty off-screen box.
  const showCard = open

  return (
    <div
      data-nb-player
      className="fixed bottom-4 right-4 z-[55] flex flex-col-reverse items-end gap-3 sm:bottom-6 sm:right-6 sm:flex-row-reverse"
    >
      {/* The record: always visible, spins while playing */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause signature track" : "Play signature track"}
        title={playing ? "Pause" : `Play ${track.title} by ${track.artist}`}
        className="nb-focus group relative h-16 w-16 shrink-0 rounded-full border-[3px] border-ink bg-ink shadow-[4px_4px_0_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: "repeating-radial-gradient(circle, #1a1a1a 0 2px, #2b2b2b 2px 4px)",
            animation: "nb-spin 3.2s linear infinite",
            animationPlayState: playing ? "running" : "paused",
          }}
        >
          <span
            className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-ink bg-coral bg-cover bg-center"
            style={track.cover ? { backgroundImage: `url(${track.cover})` } : undefined}
          >
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink bg-mist" />
          </span>
        </span>
        <span className="absolute -left-1 -top-1 flex h-6 w-6 items-center justify-center border-2 border-ink bg-amber text-ink">
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        </span>
      </button>

      {/* Now-playing card with the visible Spotify embed */}
      <div
        className={showCard ? "nb-card w-[min(18rem,calc(100vw-2rem))] p-3" : "pointer-events-none fixed -left-[9999px] top-0 w-72 opacity-0"}
        role="region"
        aria-label="Now playing"
        aria-hidden={!showCard}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="nb-label flex min-w-0 items-center gap-2 text-[10px]">
            <Equalizer active={playing} />
            <span className="truncate">{playing ? "Now playing" : "My signature track"}</span>
          </span>
          <button
            type="button"
            onClick={close}
            className="nb-focus border-2 border-ink bg-amber p-0.5 text-ink"
            aria-label={playing ? "Stop and close player" : "Close player"}
            title={playing ? "Stop & close" : "Close"}
            tabIndex={showCard ? 0 : -1}
          >
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
        {list.length > 1 && (
          <div className="mb-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={!ready}
              className="nb-focus border-2 border-ink bg-surface p-1 text-surface-fg disabled:opacity-40"
              aria-label="Previous song"
              tabIndex={showCard ? 0 : -1}
            >
              <SkipBack className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={!ready}
              className="nb-focus border-2 border-ink bg-coral p-1 text-ink disabled:opacity-40"
              aria-label="Next song"
              tabIndex={showCard ? 0 : -1}
            >
              <SkipForward className="h-3 w-3" />
            </button>
            <span className="ml-auto font-mono text-[10px] font-bold uppercase">
              Track {index + 1}/{list.length}
            </span>
          </div>
        )}
        <div className="relative min-h-[80px] border-[3px] border-ink bg-ink">
          {!ready && (
            <div className="absolute inset-0 flex items-center gap-3 p-2 text-mist">
              {track.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={track.cover} alt="" className="h-14 w-14 border-2 border-mist object-cover" />
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-sm leading-tight">{track.title}</p>
                <p className="truncate font-mono text-xs opacity-80">{track.artist}</p>
                <p className="mt-1 font-mono text-[10px] uppercase opacity-70">
                  {loaded ? "Loading Spotify…" : "Press the record to play"}
                </p>
              </div>
            </div>
          )}
          <div ref={mountRef} />
        </div>
        <p className="mt-2 font-mono text-[10px] leading-snug opacity-75">
          Not signed in to Spotify? You&apos;ll hear a 30-second preview.{" "}
          <a
            href={`https://open.spotify.com/track/${track.spotifyId}`}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showCard ? 0 : -1}
            className="nb-focus inline-flex items-center font-bold uppercase underline decoration-coral decoration-2 underline-offset-2"
          >
            Full song <ArrowUpRight className="h-3 w-3" />
          </a>
        </p>
      </div>

      {!showCard && (
        <button
          type="button"
          onClick={() => { setOpen(true); setNudge(false); ensureController() }}
          className={`nb-focus mb-1 hidden items-center gap-2 border-[3px] border-ink bg-amber px-3 py-1.5 font-mono text-xs font-bold uppercase text-ink shadow-[3px_3px_0_0_var(--shadow)] sm:flex ${
            nudge ? "animate-[nb-wobble_1.2s_ease-in-out_infinite]" : ""
          }`}
        >
          <Music2 className="h-3.5 w-3.5" />
          {nudge ? "↘ Press play" : "Soundtrack"}
        </button>
      )}
    </div>
  )
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <span className="flex h-3.5 items-end gap-[3px]" aria-hidden>
      {[0, 0.2, 0.4, 0.1].map((d, i) => (
        <span
          key={i}
          className="w-1 bg-current"
          style={{
            height: active ? undefined : "25%",
            animation: active ? `nb-eq 0.9s ${d}s ease-in-out infinite alternate` : "none",
          }}
        />
      ))}
    </span>
  )
}
