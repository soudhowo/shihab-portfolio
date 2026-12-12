"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

type NavLink = { id: string; label: string }

type SiteNavProps = {
  links: NavLink[]
  variant?: "home" | "life"
}

export function SiteNav({ links, variant = "home" }: SiteNavProps) {
  const [active, setActive] = useState(links[0]?.id)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const pos = window.scrollY + 140
      for (const { id } of links) {
        const el = document.getElementById(id)
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(id)
          break
        }
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [links])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
        aria-label="Main"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div
            className={`flex items-center justify-between gap-4 border-[3px] border-ink bg-paper px-3 py-2 transition-shadow duration-300 sm:px-4 ${
              scrolled ? "nb-shadow" : ""
            }`}
          >
            {variant === "life" ? (
              <Link href="/" className="nb-btn bg-khaki px-3 py-2 text-ink">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to work</span>
              </Link>
            ) : (
              <a href="#hero" className="group flex items-center gap-3 nb-focus" aria-label="Back to top">
                <span className="nb-border flex h-10 w-10 items-center justify-center bg-coral font-display text-lg text-ink transition-transform group-hover:-rotate-12">
                  SY
                </span>
                <span className="hidden font-display text-lg uppercase sm:block">Shihab Yousuf</span>
              </a>
            )}

            <div className="hidden items-center gap-1 lg:flex">
              {links.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`nb-focus px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                    active === id ? "nb-border bg-khaki text-ink" : "border-[3px] border-transparent hover:bg-khaki/50"
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {variant === "home" ? (
                <Link href="/life-beyond-code" className="nb-btn hidden bg-coral px-3 py-2 text-ink sm:inline-flex">
                  Life beyond code
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null}
              <ThemeToggle />
              <button
                type="button"
                className="nb-btn bg-ink px-3 py-2 text-cream lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-khaki text-ink transition-transform duration-500 lg:hidden ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b-[3px] border-ink p-5">
          <span className="nb-label">Menu</span>
          <button type="button" className="nb-btn bg-coral px-3 py-2" onClick={() => setOpen(false)} aria-label="Close menu" tabIndex={open ? 0 : -1}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 px-6">
          {links.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="group flex items-baseline gap-4 border-b-[3px] border-ink py-3 font-display text-4xl uppercase sm:text-5xl"
            >
              <span className="font-mono text-sm">0{i + 1}</span>
              <span className="transition-transform group-hover:translate-x-3">{label}</span>
            </a>
          ))}
          {variant === "home" ? (
            <Link
              href="/life-beyond-code"
              tabIndex={open ? 0 : -1}
              className="nb-btn mt-8 self-start bg-coral text-base"
              onClick={() => setOpen(false)}
            >
              Life beyond code <ArrowUpRight className="h-5 w-5" />
            </Link>
          ) : (
            <Link href="/" tabIndex={open ? 0 : -1} className="nb-btn mt-8 self-start bg-coral text-base">
              <ArrowLeft className="h-5 w-5" /> Back to work
            </Link>
          )}
        </div>
      </div>
    </>
  )
}
