"use client"

import Link from "next/link"
import { useState } from "react"
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Check,
  Code,
  Copy,
  Facebook,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Twitter,
} from "lucide-react"
import { SiteNav } from "@/components/brutal/site-nav"
import { Marquee } from "@/components/brutal/marquee"
import { Reveal } from "@/components/brutal/reveal"
import { SectionHeading } from "@/components/brutal/section-heading"
import { DraggableSticker, KickBall, TypeRotator } from "@/components/brutal/hero-bits"
import { NameCipher } from "@/components/brutal/name-cipher"

const EMAIL = "sourjo.shihab1@gmail.com"

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Toolkit" },
  { id: "contact", label: "Contact" },
]

const projects = [
  {
    title: "AI Code Assistant",
    description:
      "Intelligent code analysis and suggestions powered by AI. Built with Next.js and TypeScript, featuring modern UI components and real-time code analysis capabilities.",
    tech: ["TypeScript", "Next.js", "React", "AI/ML", "Tailwind CSS"],
    github: "https://github.com/soudhowo/ai-code-assistant",
    demo: "",
    tag: "AI",
    color: "bg-amber",
  },
  {
    title: "Geodetic Survey Corporation Website",
    description:
      "Helped build a professional website for a government-registered land surveying company with over 20 years of experience. The website showcases their services, technologies, and nationwide coverage across Bangladesh.",
    tech: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
    github: "",
    demo: "https://www.geodeticbd.com/",
    tag: "Client work",
    color: "bg-coral",
  },
  {
    title: "Online Business SEO & Product Management",
    description:
      "Contributed to an online business by handling their SEO optimizations and product management. Improved search engine visibility and streamlined product operations for better customer experience.",
    tech: ["SEO", "Product Management", "Digital Marketing", "Analytics"],
    github: "",
    demo: "",
    tag: "Growth",
    color: "bg-surface",
  },
]

const skills: { category: string; items: string[]; color: string }[] = [
  { category: "AI & Machine Learning", items: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV"], color: "bg-coral" },
  { category: "Web Development", items: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"], color: "bg-amber" },
  { category: "Programming Languages", items: ["Python", "JavaScript", "Java", "C++", "SQL"], color: "bg-surface" },
  { category: "Tools & Platforms", items: ["Git", "Docker", "AWS", "MongoDB", "PostgreSQL"], color: "bg-navy text-mist" },
]

const traits = [
  { icon: Sparkles, title: "Problem Solver", text: "Love tackling complex algorithmic challenges", color: "bg-amber" },
  { icon: Code, title: "Full-Stack Developer", text: "Building end-to-end solutions with modern tech", color: "bg-coral" },
  { icon: Brain, title: "AI Researcher", text: "Exploring the frontiers of machine learning", color: "bg-surface" },
]

const scoreboard = [
  { value: "03", label: "Titles & awards" },
  { value: "02", label: "Goals on debut" },
  { value: "03", label: "Projects shipped" },
  { value: "∞", label: "Hunger to win" },
]

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shihab-yousuf-b17475291/", icon: Linkedin, color: "bg-amber" },
  { label: "GitHub", href: "https://github.com/soudhowo", icon: Github, color: "bg-surface" },
  { label: "Instagram", href: "https://www.instagram.com/soudhowo/", icon: Instagram, color: "bg-amber" },
  { label: "Facebook", href: "https://www.facebook.com/soudhowo", icon: Facebook, color: "bg-surface" },
  { label: "X (Twitter)", href: "https://x.com/IamSHIHABYOUSUF", icon: Twitter, color: "bg-amber" },
  { label: "LeetCode", href: "https://leetcode.com/soudhowo", icon: Code, color: "bg-surface" },
]

const teaserPhotos = [
  { src: "/img/thumb/sports3.webp", caption: "MVP on stage", rotate: -8 },
  { src: "/img/thumb/lens-6.webp", caption: "sky on fire", rotate: 4 },
  { src: "/img/thumb/life-1.webp", caption: "beach day", rotate: -3 },
]

export default function Portfolio() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <div className="nb-dots min-h-screen overflow-x-hidden">
      <SiteNav links={navLinks} />

      {/* ── HERO ─────────────────────────────────────── */}
      <section id="hero" className="relative flex min-h-screen items-center pb-16 pt-32 md:pt-36">
        <div className="container mx-auto grid items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
          <div className="relative">
            <Reveal className="nb-label mb-6 inline-flex items-center gap-2 border-[3px] border-ink bg-surface px-3 py-2 text-surface-fg">
              <span className="h-2.5 w-2.5 animate-pulse bg-coral" /> CS @ BRAC<span className="hidden sm:inline">&nbsp;University</span> · Dhaka<span className="hidden sm:inline">, BD</span>
            </Reveal>

            <h1 className="font-display uppercase leading-[0.85]">
              <Reveal as="span" className="block text-[clamp(3.6rem,13vw,10rem)]" delay={80}>
                Shihab
              </Reveal>
              <Reveal as="span" className="mt-2 inline-block" delay={180} rotate={-6}>
                <span className="inline-block -rotate-2 border-4 border-ink bg-coral px-3 text-[clamp(3.6rem,13vw,10rem)] text-ink shadow-[8px_8px_0_0_var(--shadow)] sm:px-5">
                  <NameCipher word="Yousuf" />
                </span>
              </Reveal>
            </h1>

            <Reveal delay={300} className="mt-10 max-w-xl">
              <p className="font-display text-2xl uppercase leading-tight sm:text-3xl">
                I build{" "}
                <TypeRotator
                  words={["AI tools", "web apps", "smart systems", "clean UIs"]}
                  className="bg-amber px-2 text-ink"
                />
              </p>
              <p className="mt-4 text-lg leading-relaxed opacity-85">
                Computer Science student &amp; AI enthusiast, passionate about building innovative solutions that make a
                difference. Off the keyboard, I win football trophies and chase skies with a camera.
              </p>
            </Reveal>

            <Reveal delay={420} className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="nb-btn bg-ink text-mist">
                <Mail className="h-4 w-4" /> Contact me
              </a>
              <a href="https://github.com/soudhowo" target="_blank" rel="noopener noreferrer" className="nb-btn bg-amber text-ink">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href="https://leetcode.com/soudhowo" target="_blank" rel="noopener noreferrer" className="nb-btn bg-surface text-surface-fg">
                <Code className="h-4 w-4" /> LeetCode
              </a>
            </Reveal>

            <Reveal delay={520} className="mt-10">
              <KickBall />
            </Reveal>
          </div>

          {/* Photo + stickers */}
          <Reveal delay={250} rotate={6} className="relative mx-auto w-full max-w-[26rem]">
            <div className="absolute inset-0 translate-x-5 translate-y-5 border-[3px] border-ink bg-amber" aria-hidden />
            <div className="relative rotate-2 border-[3px] border-ink bg-surface p-3 pb-14 transition-transform duration-300 hover:rotate-0">
              <img
                src="/img/full/placeholder-user.webp"
                alt="Shihab Yousuf"
                className="aspect-[4/5] w-full border-[3px] border-ink object-cover"
              />
              <p className="absolute bottom-3 left-0 right-0 text-center font-hand text-2xl text-surface-fg">that&apos;s me :)</p>
            </div>

            <DraggableSticker className="-left-6 top-6 bg-coral sm:-left-12" rotate={-10}>
              🤖 AI nerd
            </DraggableSticker>
            <DraggableSticker className="-right-3 top-1/3 bg-amber sm:-right-10" rotate={8}>
              🏆 BUFL&apos;10 MVP
            </DraggableSticker>
            <DraggableSticker className="-left-4 bottom-24 bg-paper text-fg sm:-left-14" rotate={5}>
              📸 Photographer
            </DraggableSticker>
            <DraggableSticker className="-right-2 -bottom-4 bg-coral" rotate={-4}>
              ⚽ Champion
            </DraggableSticker>
            <p className="nb-label absolute -bottom-12 left-0 right-0 text-center opacity-60">psst… drag the stickers</p>
          </Reveal>
        </div>

        <a
          href="#about"
          className="nb-focus absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce md:block"
          aria-label="Scroll to about"
        >
          <ArrowDown className="h-7 w-7" />
        </a>
      </section>

      {/* ── MARQUEE ─────────────────────────────────── */}
      <div className="relative z-10 -mx-4 -rotate-2 border-y-4 border-ink bg-coral py-4 font-display text-2xl uppercase text-ink sm:text-3xl">
        <Marquee
          items={["Computer Science", "AI Enthusiast", "Full-Stack Dev", "Inter-University Champion", "BUFL'10 MVP", "Photographer", "Gamer"]}
        />
      </div>

      {/* ── ABOUT ───────────────────────────────────── */}
      <section id="about" className="py-28 md:py-36">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading index="01" label="About me" title="Code. Kick. Click." kicker="A CS student who treats every bug like a final and every final like a bug to squash." />

          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Reveal className="nb-card p-7 sm:p-10">
              <div className="mb-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="nb-border flex h-11 w-11 items-center justify-center bg-amber text-ink">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl uppercase">Education</h3>
                </div>
                <p className="text-lg leading-relaxed">
                  Currently pursuing Computer Science at <mark className="bg-amber px-1 text-ink">BRAC University</mark>, where
                  I&apos;m diving deep into algorithms, data structures, and cutting-edge AI technologies.
                </p>
              </div>
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="nb-border flex h-11 w-11 items-center justify-center bg-coral text-ink">
                    <Brain className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl uppercase">AI Passion</h3>
                </div>
                <p className="text-lg leading-relaxed">
                  I&apos;m fascinated by the potential of artificial intelligence to solve complex problems. From machine
                  learning to neural networks, I love exploring how AI can transform industries and improve lives.
                </p>
              </div>
            </Reveal>

            <div className="flex flex-col gap-5">
              {traits.map(({ icon: Icon, title, text, color }, i) => (
                <Reveal
                  key={title}
                  delay={i * 120}
                  className={`nb-border nb-shadow nb-press flex items-center gap-4 p-5 ${color} ${color === "bg-surface" ? "text-surface-fg" : "text-ink"}`}
                >
                  <span className="nb-border flex h-12 w-12 shrink-0 items-center justify-center bg-paper text-fg">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg uppercase">{title}</h4>
                    <p className="text-sm opacity-90">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Scoreboard */}
          <Reveal className="mt-10 border-[3px] border-ink bg-navy text-mist nb-shadow">
            <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-5 py-3">
              <span className="nb-label text-amber">The scoreboard</span>
              <span className="nb-label flex items-center gap-2 text-coral">
                <span className="h-2 w-2 animate-pulse rounded-full bg-coral" /> Live
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4">
              {scoreboard.map(({ value, label }, i) => (
                <div
                  key={label}
                  className={`flex flex-col items-center gap-2 p-6 text-center ${i % 2 === 0 ? "border-r-[3px]" : ""} ${
                    i < 2 ? "border-b-[3px] md:border-b-0" : ""
                  } border-ink md:border-r-[3px] md:last:border-r-0`}
                >
                  <span className="font-mono text-5xl font-bold text-amber sm:text-6xl">{value}</span>
                  <span className="nb-label opacity-80">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PROJECTS ────────────────────────────────── */}
      <section id="projects" className="border-y-4 border-ink bg-amber py-28 text-ink md:py-36 [--shadow:#111] [--line:#111]">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading index="02" label="Selected work" title="Things I built" accent="coral" kicker="Real projects for real people. Hover around, they don't bite." />

          <div className="flex flex-col gap-10">
            {projects.map((project, i) => {
              const href = project.demo || project.github
              return (
                <Reveal key={project.title} rotate={i % 2 ? 2 : -2}>
                  <article
                    className={`group nb-border nb-press relative grid gap-6 p-6 shadow-[8px_8px_0_0_#111] sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10 ${
                      project.color === "bg-surface" ? "bg-white" : project.color === "bg-coral" ? "bg-coral" : "bg-white"
                    }`}
                  >
                    <span className="font-display text-7xl leading-none text-ink/90 transition-transform duration-300 group-hover:-rotate-6 md:text-8xl">
                      0{i + 1}
                    </span>
                    <div>
                      <span className="nb-label mb-3 inline-block border-2 border-ink bg-ink px-2 py-1 text-amber">{project.tag}</span>
                      <h3 className="mb-4 font-display text-3xl uppercase leading-tight sm:text-4xl">{project.title}</h3>
                      <p className="mb-6 max-w-2xl text-base leading-relaxed sm:text-lg">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="nb-chip bg-white">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-row gap-3 md:flex-col">
                      {project.github ? (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="nb-btn bg-white">
                          <Github className="h-4 w-4" /> Code
                        </a>
                      ) : null}
                      {project.demo ? (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="nb-btn bg-ink text-mist">
                          Live <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : null}
                      {!href ? <span className="nb-label border-2 border-dashed border-ink px-3 py-2">Private project</span> : null}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── SKILLS ──────────────────────────────────── */}
      <section id="skills" className="py-28 md:py-36">
        <div className="container mx-auto px-4 sm:px-6">
          <SectionHeading index="03" label="Skills & technologies" title="The toolkit" kicker="What I reach for when something needs building, training, or fixing at 3 AM." />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ category, items, color }, i) => (
              <Reveal
                key={category}
                delay={i * 100}
                className={`nb-border nb-shadow nb-press flex flex-col p-6 ${color} ${color === "bg-surface" ? "text-surface-fg" : color.includes("text-") ? "" : "text-ink"}`}
              >
                <span className="mb-6 font-mono text-sm font-bold">[{String(i + 1).padStart(2, "0")}]</span>
                <h3 className="mb-6 font-display text-xl uppercase leading-tight">{category}</h3>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {items.map((s) => (
                    <li key={s} className="nb-chip bg-paper text-fg">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24 border-y-[3px] border-ink bg-ink py-3 font-mono text-lg font-bold uppercase text-amber">
          <Marquee
            reverse
            speed={40}
            separator="//"
            items={["Python", "TensorFlow", "PyTorch", "React", "Next.js", "TypeScript", "Node.js", "Docker", "AWS", "PostgreSQL", "OpenCV", "C++"]}
          />
        </div>
      </section>

      {/* ── LIFE BEYOND CODE TEASER ─────────────────── */}
      <section className="pb-28 md:pb-36">
        <div className="container mx-auto px-4 sm:px-6">
          <Reveal className="nb-card relative grid items-center gap-12 overflow-hidden p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <span className="nb-label mb-4 inline-block border-2 border-ink bg-coral px-2 py-1 text-ink">Side B</span>
              <h2 className="mb-5 font-display text-4xl uppercase leading-[0.95] sm:text-6xl">There&apos;s more to me than code.</h2>
              <p className="mb-8 max-w-md text-lg leading-relaxed opacity-85">
                Unsold at auction, then MVP and champion. A camera roll full of skies. A competitive streak that shows up in
                every game. Come see the other side.
              </p>
              <Link href="/life-beyond-code" className="nb-btn bg-coral text-ink">
                Life beyond code <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <Link href="/life-beyond-code" className="nb-focus relative block h-80 sm:h-96" aria-label="Open Life Beyond Code">
              {teaserPhotos.map((p, i) => (
                <figure
                  key={p.src}
                  className="absolute w-44 border-[3px] border-ink bg-white p-2 pb-8 shadow-[6px_6px_0_0_#111] transition-transform duration-300 hover:z-10 hover:scale-110 sm:w-52"
                  style={{
                    left: `${8 + i * 26}%`,
                    top: `${i === 1 ? 8 : 18 + i * 4}%`,
                    transform: `rotate(${p.rotate}deg)`,
                  }}
                >
                  <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-2 bg-amber/80 border border-ink/20" aria-hidden />
                  <img src={p.src} alt="" className="aspect-square w-full object-cover" loading="lazy" />
                  <figcaption className="absolute bottom-1 left-0 right-0 text-center font-hand text-lg text-ink">{p.caption}</figcaption>
                </figure>
              ))}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────── */}
      <section id="contact" className="border-t-4 border-ink bg-coral py-28 text-ink md:py-36 [--shadow:#111] [--line:#111]">
        <div className="container mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="nb-label mb-6 inline-flex items-center gap-3">
              <span className="nb-border bg-amber px-2 py-1">§ 04</span> Let&apos;s connect
            </span>
            <h2 className="font-display text-[clamp(3rem,10vw,8.5rem)] uppercase leading-[0.85]">
              Let&apos;s build
              <br />
              something <span className="inline-block -rotate-2 border-4 border-ink bg-amber px-3">loud.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
              I&apos;m always excited to discuss AI, collaborate on projects, or just chat about technology. Feel free to reach
              out!
            </p>
          </Reveal>

          <Reveal delay={150} className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="nb-border flex flex-col gap-4 bg-white p-6 shadow-[6px_6px_0_0_#111] sm:flex-row sm:items-center sm:justify-between">
              <a href={`mailto:${EMAIL}`} className="nb-focus flex min-w-0 items-center gap-3 font-mono text-sm font-bold hover:underline sm:text-base">
                <Mail className="h-5 w-5 shrink-0" />
                <span className="truncate">{EMAIL}</span>
              </a>
              <button type="button" onClick={copyEmail} className="nb-btn shrink-0 bg-amber px-3 py-2">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <a
              href="tel:+8801732309825"
              className="nb-border nb-press flex items-center gap-3 bg-white p-6 font-mono text-sm font-bold shadow-[6px_6px_0_0_#111] sm:text-base"
            >
              <Phone className="h-5 w-5" /> +880 1732309825
            </a>
          </Reveal>

          <Reveal delay={250} className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {socials.map(({ label, href, icon: Icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`nb-btn ${color === "bg-surface" ? "bg-white" : color} py-5`}
              >
                <Icon className="h-5 w-5" /> {label}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer className="border-t-4 border-ink bg-ink py-10 text-mist [--shadow:#F39C12]">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <p className="font-mono text-sm">© {new Date().getFullYear()} Shihab Yousuf. Built with Next.js and lots of vibes 😉</p>
          <a href="#hero" className="nb-btn border-amber bg-amber px-3 py-2 text-ink">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
