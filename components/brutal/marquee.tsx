type MarqueeProps = {
  items: string[]
  className?: string
  speed?: number
  reverse?: boolean
  separator?: string
}

export function Marquee({ items, className = "", speed = 30, reverse = false, separator = "✦" }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6">{item}</span>
          <span>{separator}</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div
        className={`nb-marquee-track flex w-max ${reverse ? "reverse" : ""}`}
        style={{ ["--marquee-speed" as string]: `${speed}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
