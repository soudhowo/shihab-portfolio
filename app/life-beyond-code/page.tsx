"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Copy, Gamepad2, Medal } from "lucide-react"
import { SiteNav } from "@/components/brutal/site-nav"
import { Marquee } from "@/components/brutal/marquee"
import { Reveal } from "@/components/brutal/reveal"
import { PolaroidWall } from "@/components/brutal/polaroid-wall"
import { stories, type Story } from "@/lib/life-stories"

const navLinks = [
  { id: "football", label: "Football" },
  { id: "lens", label: "Lens" },
  { id: "gamer", label: "Gamer" },
  { id: "moments", label: "Moments" },
]

const accentBg: Record<Story["accent"], string> = {
  coral: "bg-coral text-ink",
  amber: "bg-amber text-ink",
  navy: "bg-navy text-mist",
  paper: "bg-surface text-surface-fg",
}

const LONG_STORY = 420

export default function LifeBeyondCode() {
  return (
    <div className="nb-dots min-h-screen overflow-x-hidden">
      <SiteNav links={navLinks} variant="life" />

      {/* ── HERO ─────────────────────────────────────── */}
      <header className="pb-16 pt-36 md:pt-44">
        <div className="container relative mx-auto px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-center lg:gap-14 xl:grid-cols-[minmax(0,1fr)_28rem]">
          {/* Polaroid fan on wide screens: its own column, so it never covers the heading */}
          <div aria-hidden className="pointer-events-none relative hidden h-[30rem] w-full lg:order-2 lg:block">
            {[
              { src: "/img/thumb/lens-6.webp", caption: "sky on fire", r: -12, x: "0%", y: 40 },
              { src: "/img/thumb/life-3.webp", caption: "the boys", r: 7, x: "38%", y: 0 },
              { src: "/img/thumb/sports1.webp", caption: "trophy in hand", r: -3, x: "16%", y: 170 },
            ].map((p, i) => (
              <Reveal key={p.src} delay={300 + i * 150} rotate={p.r * 2} className="absolute" style={{ left: p.x, top: p.y }}>
                <figure className="relative w-56 border-[3px] border-ink bg-white p-2.5 pb-11 shadow-[8px_8px_0_0_#111]" style={{ transform: `rotate(${p.r}deg)` }}>
                  <span className="absolute -top-4 left-1/2 h-7 w-20 -translate-x-1/2 rotate-3 bg-amber/85" />
                  <img src={p.src} alt="" className="aspect-square w-full border-2 border-ink object-cover" />
                  <figcaption className="absolute bottom-2 left-0 right-0 text-center font-hand text-xl text-ink">{p.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="lg:order-1">
          <Reveal className="nb-label mb-6 inline-block border-[3px] border-ink bg-surface px-3 py-2 text-surface-fg">Side B · the human behind the code</Reveal>
          <h1 className="font-display uppercase leading-[0.85]">
            <Reveal as="span" delay={80} className="block text-[clamp(3.4rem,12vw,9.5rem)] lg:text-[clamp(4.5rem,8.5vw,8.5rem)]">
              Life
            </Reveal>
            <Reveal as="span" delay={160} className="block text-[clamp(3.4rem,12vw,9.5rem)] lg:text-[clamp(4.5rem,8.5vw,8.5rem)]">
              beyond{" "}
              <span className="inline-block rotate-2 border-4 border-ink bg-coral px-3 text-ink shadow-[8px_8px_0_0_var(--shadow)]">code</span>
            </Reveal>
          </h1>
          <Reveal delay={280} className="mt-10 inline-block -rotate-2 border-[3px] border-ink bg-amber px-5 py-3 font-hand text-2xl text-ink shadow-[5px_5px_0_0_var(--shadow)] sm:text-3xl">
            When my ahh is not glued to the PC
          </Reveal>
          </div>
          </div>

          {/* Chapter index */}
          <Reveal delay={360} className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {stories.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={`nb-btn nb-focus flex-col items-start gap-1 p-4 text-left normal-case ${accentBg[s.accent]}`}>
                <span className="font-mono text-xs">CH. {s.number}</span>
                <span className="font-display text-base uppercase leading-tight sm:text-lg">{s.title.replace(" ❤️", "")}</span>
              </a>
            ))}
          </Reveal>
        </div>
      </header>

      <div className="relative z-10 -mx-4 rotate-1 border-y-4 border-ink bg-ink py-3 font-display text-xl uppercase text-amber sm:text-2xl">
        <Marquee items={["Footballer", "Photographer", "Gamer", "Traveller", "Friend", "Unsold → MVP"]} speed={35} />
      </div>

      {/* ── CHAPTERS ─────────────────────────────────── */}
      <main>
        {stories.map((story, i) => (
          <Chapter key={story.id} story={story} flip={i % 2 === 1} />
        ))}
      </main>

      {/* ── OUTRO ───────────────────────────────────── */}
      <section className="border-t-4 border-ink bg-coral py-24 text-ink [--shadow:#111]">
        <div className="container mx-auto px-4 text-center sm:px-6">
          <Reveal>
            <p className="mx-auto max-w-3xl font-display text-3xl uppercase leading-tight sm:text-5xl">
              Life is more than just code. It&apos;s about experiences, growth, and the stories we create along the way 😊
            </p>
            <Link href="/#projects" className="nb-btn mt-10 bg-amber">
              Now back to the code <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <footer className="border-t-4 border-ink bg-ink py-8 text-center font-mono text-sm text-mist">
        © {new Date().getFullYear()} Shihab Yousuf · Life Beyond Code
      </footer>
    </div>
  )
}

function Chapter({ story, flip }: { story: Story; flip: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = story.description.length > LONG_STORY
  const text = isLong && !expanded ? story.description.slice(0, story.description.lastIndexOf(" ", LONG_STORY)) + "…" : story.description

  return (
    <section id={story.id} className="border-b-4 border-ink py-24 md:py-32 last:border-b-0">
      <div className="container mx-auto px-4 sm:px-6">
        <div className={`mb-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {/* Title block */}
          <Reveal rotate={flip ? 3 : -3}>
            <span className="block font-display text-[7rem] leading-none text-transparent [-webkit-text-stroke:3px_var(--fg)] sm:text-[10rem]">
              {story.number}
            </span>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.95] sm:text-6xl">{story.title}</h2>
            <p className={`mt-5 inline-block -rotate-1 border-[3px] border-ink px-3 py-1 font-hand text-2xl shadow-[4px_4px_0_0_var(--shadow)] ${accentBg[story.accent]}`}>
              {story.subtitle}
            </p>
          </Reveal>

          {/* Story card */}
          <Reveal delay={120} className="nb-card p-6 sm:p-8">
            <p className="text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:border-[3px] first-letter:border-ink first-letter:bg-amber first-letter:px-2 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-ink">
              {text}
            </p>
            {isLong ? (
              <button type="button" onClick={() => setExpanded((e) => !e)} className="nb-btn mt-5 bg-amber px-3 py-2 text-ink">
                {expanded ? "Show less" : "Read the full story"}
              </button>
            ) : null}
            <ul className="mt-6 flex flex-wrap gap-3 border-t-[3px] border-dashed border-ink pt-6">
              {story.achievements.map((a, i) => (
                <li
                  key={a}
                  className={`flex items-center gap-2 border-[3px] border-ink px-3 py-1.5 font-mono text-xs font-bold uppercase text-ink shadow-[3px_3px_0_0_#111] ${
                    i % 2 === 0 ? "bg-coral" : "bg-amber"
                  }`}
                  style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
                >
                  <Medal className="h-4 w-4" /> {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {story.gamingProfiles ? (
          <GamerTags profiles={story.gamingProfiles} />
        ) : (
          <PolaroidWall photos={story.photos} gif={story.gif} storyTitle={story.title} />
        )}
      </div>
    </section>
  )
}

function GamerTags({ profiles }: { profiles: NonNullable<Story["gamingProfiles"]> }) {
  const [copied, setCopied] = useState<string | null>(null)
  const colors = ["bg-coral", "bg-amber", "bg-white"]

  const copy = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle)
      setCopied(handle)
      setTimeout(() => setCopied(null), 1600)
    } catch {}
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      {profiles.map((p, i) => (
        <Reveal key={p.platform} delay={i * 120} rotate={i % 2 ? 3 : -3}>
          <div className={`nb-border nb-press relative overflow-hidden p-6 text-ink shadow-[8px_8px_0_0_var(--shadow)] ${colors[i % colors.length]}`}>
            <div className="mb-8 flex items-start justify-between">
              <span className="nb-border flex h-14 w-14 items-center justify-center bg-ink text-amber">
                <Gamepad2 className="h-7 w-7" />
              </span>
              <span className="nb-label border-2 border-ink bg-white px-2 py-1">Player {String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="nb-label mb-1 opacity-70">{p.platform}</p>
            <p className="mb-6 break-all font-display text-3xl">{p.handle}</p>
            <div className="flex flex-wrap gap-3 [--shadow:#111] [--line:#111]">
              <button type="button" onClick={() => copy(p.handle)} className="nb-btn bg-white px-3 py-2">
                {copied === p.handle ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied === p.handle ? "Copied" : "Copy tag"}
              </button>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="nb-btn bg-ink px-3 py-2 text-mist">
                  Profile <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
            <span aria-hidden className="pointer-events-none absolute -bottom-6 -right-2 font-display text-8xl opacity-10">
              GG
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
