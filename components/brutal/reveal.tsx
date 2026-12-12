"use client"

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react"

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  rotate?: number
  style?: CSSProperties
}

/** Fades and springs its children in the first time they scroll into view. */
export function Reveal({ children, as: Tag = "div", className = "", delay = 0, rotate = 0, style }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in")
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`nb-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms`, ["--reveal-rotate" as string]: `${rotate}deg`, ...style }}
    >
      {children}
    </Tag>
  )
}
