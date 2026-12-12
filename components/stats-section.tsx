"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: 3, suffix: "", label: "file formats: PDF, DOCX and TXT" },
  { value: 6, suffix: "", label: "structured sections in every brief" },
  { value: 3, suffix: "", label: "steps from upload to brief" },
  { value: 10, suffix: "MB", label: "maximum size per document" },
]

function AnimatedNumber({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1200
    const startTime = performance.now()
    let frame: number
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, value])

  return (
    <span>
      {current}
      {suffix && <span className="text-accent">{suffix}</span>}
    </span>
  )
}

export function StatsSection() {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} aria-label="BriefReady at a glance" className="border-y border-border/40 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center text-center">
              <dt className="mt-1 text-sm text-muted-foreground text-balance">{stat.label}</dt>
              <dd className="font-mono text-5xl font-bold tracking-tight">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} start={inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
