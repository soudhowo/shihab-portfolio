import { Reveal } from "./reveal"

type SectionHeadingProps = {
  index: string
  label: string
  title: string
  accent?: "coral" | "khaki"
  kicker?: string
}

export function SectionHeading({ index, label, title, accent = "khaki", kicker }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="nb-label mb-4 flex items-center gap-3">
          <span className={`nb-border ${accent === "coral" ? "bg-coral" : "bg-khaki"} px-2 py-1 text-ink`}>§ {index}</span>
          <span>{label}</span>
        </div>
        <h2 className="font-display text-5xl uppercase leading-[0.9] sm:text-6xl md:text-8xl">{title}</h2>
      </div>
      {kicker ? <p className="max-w-sm font-mono text-sm leading-relaxed opacity-80">{kicker}</p> : null}
    </Reveal>
  )
}
