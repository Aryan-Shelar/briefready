"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Sparkles, ListChecks } from "lucide-react"

const HeroScene = dynamic(() => import("@/components/hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-10 w-10 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  ),
})

const statusMessages = [
  "Reading 3 documents",
  "Extracting key points",
  "Flagging critical dates and obligations",
  "Structuring your brief",
]

export function HeroSection() {
  const router = useRouter()
  const [displayedText1, setDisplayedText1] = useState("")
  const [displayedText2, setDisplayedText2] = useState("")
  const [isTypingDone, setIsTypingDone] = useState(false)
  const [statusIndex, setStatusIndex] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const text1 = "Stop Reading Everything."
  const text2 = "Start Understanding What Matters."

  useEffect(() => {
    let currentIndex = 0
    const fullText = text1 + "|" + text2

    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        const parts = fullText.substring(0, currentIndex).split("|")
        setDisplayedText1(parts[0] || "")
        setDisplayedText2(parts[1] || "")
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTypingDone(true)
      }
    }, 38)

    return () => clearInterval(typeInterval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setStatusIndex((prev) => (prev + 1) % statusMessages.length), 2200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    interface GridDot {
      x: number
      y: number
      direction: "horizontal" | "vertical"
      speed: number
      size: number
      opacity: number
      targetX: number
      targetY: number
      trail: { x: number; y: number }[]
    }

    const color = "rgba(255, 255, 255, 0.5)"
    const gridSize = 64
    const dotCount = 24

    const snapToGrid = (value: number) => Math.round(value / gridSize) * gridSize

    const gridDots: GridDot[] = Array.from({ length: dotCount }, () => {
      const x = snapToGrid(Math.random() * canvas.offsetWidth)
      const y = snapToGrid(Math.random() * canvas.offsetHeight)
      return {
        x,
        y,
        direction: Math.random() > 0.5 ? "horizontal" : "vertical",
        speed: Math.random() * 6 + 5,
        size: Math.random() * 2 + 1.5,
        opacity: Math.random() * 0.5 + 0.3,
        targetX: x,
        targetY: y,
        trail: [],
      }
    })

    let animationId: number
    let lastTime = 0
    const frameInterval = 1000 / 30

    const animate = (currentTime: number) => {
      animationId = requestAnimationFrame(animate)
      const deltaTime = currentTime - lastTime
      if (deltaTime < frameInterval) return
      lastTime = currentTime - (deltaTime % frameInterval)

      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      gridDots.forEach((dot) => {
        dot.trail.unshift({ x: dot.x, y: dot.y })
        if (dot.trail.length > 10) dot.trail.pop()

        if (dot.direction === "horizontal") {
          if (Math.abs(dot.x - dot.targetX) < dot.speed) {
            dot.x = dot.targetX
            if (Math.random() > 0.7) {
              dot.direction = "vertical"
              dot.targetY = dot.y + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1) * gridSize
            } else {
              dot.targetX = dot.x + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 8) + 2) * gridSize
            }
          } else {
            dot.x += dot.x < dot.targetX ? dot.speed : -dot.speed
          }
        } else {
          if (Math.abs(dot.y - dot.targetY) < dot.speed) {
            dot.y = dot.targetY
            if (Math.random() > 0.7) {
              dot.direction = "horizontal"
              dot.targetX = dot.x + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 8) + 2) * gridSize
            } else {
              dot.targetY = dot.y + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1) * gridSize
            }
          } else {
            dot.y += dot.y < dot.targetY ? dot.speed : -dot.speed
          }
        }

        const w = canvas.offsetWidth
        const h = canvas.offsetHeight
        if (dot.x < -gridSize || dot.x > w + gridSize || dot.y < -gridSize || dot.y > h + gridSize) {
          dot.x = snapToGrid(Math.random() * w)
          dot.y = snapToGrid(Math.random() * h)
          dot.targetX = dot.x
          dot.targetY = dot.y
          dot.trail = []
        }

        if (dot.trail.length > 1) {
          ctx.beginPath()
          ctx.moveTo(dot.x, dot.y)
          for (const point of dot.trail) ctx.lineTo(point.x, point.y)
          ctx.strokeStyle = color
          ctx.globalAlpha = dot.opacity * 0.4
          ctx.lineWidth = dot.size
          ctx.lineCap = "round"
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = dot.opacity
        ctx.fill()
      })

      ctx.globalAlpha = 1
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-16 lg:pt-40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Understand More. Read Less. Be Ready.
          </div>

          <h1 className="relative font-mono text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="sr-only">
              {text1} {text2}
            </span>
            <span className="invisible block" aria-hidden="true">
              <span className="block text-balance">{text1}</span>
              <span className="block text-balance">{text2}</span>
            </span>

            <span className="absolute inset-0 flex flex-col items-center" aria-hidden="true">
              <span className="block text-balance bg-gradient-to-r from-[#FFEFBA] to-[#FFFFFF] bg-clip-text text-transparent">
                {displayedText1}
                {displayedText2 === "" && (
                  <span className="ml-1 inline-block h-[0.9em] w-[3px] bg-accent align-middle animate-pulse" />
                )}
              </span>
              <span className="block text-balance bg-gradient-to-r from-[#E44D26] to-[#F16529] bg-clip-text text-transparent">
                {displayedText2}
                {displayedText2 !== "" && (
                  <span
                    className={`ml-1 inline-block h-[0.9em] w-[3px] bg-accent align-middle ${
                      isTypingDone ? "animate-blink" : "animate-pulse"
                    }`}
                  />
                )}
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Turn lengthy documents into clear summaries, extract critical insights, and understand important
            information in minutes with AI.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group w-full transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 sm:w-auto"
              onClick={() => router.push("/workspace")}
            >
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent transition-all hover:-translate-y-0.5 sm:w-auto"
              onClick={() => router.push("/how-it-works")}
            >
              See How It Works
            </Button>
          </div>
        </div>

        <div className="relative mt-16 sm:mt-20">
          <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 opacity-50 blur-3xl" />

          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-[#141414] shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">briefready — analysis</span>
              </div>
              <div className="flex items-center gap-2" aria-live="polite">
                <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span key={statusIndex} className="font-mono text-xs text-accent animate-in fade-in">
                  {statusMessages[statusIndex]}
                </span>
              </div>
            </div>

            <div className="relative h-[320px] bg-[radial-gradient(ellipse_at_center,#1c1c1c_0%,#121212_70%)] sm:h-[420px] lg:h-[460px]">
              <HeroScene />

              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-6">
                <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2 backdrop-blur">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div className="text-left">
                    <p className="font-mono text-[11px] text-foreground">Your documents</p>
                    <p className="text-[10px] text-muted-foreground">PDF · DOCX · TXT</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-accent/40 bg-background/70 px-3 py-2 backdrop-blur">
                  <ListChecks className="h-4 w-4 text-accent" />
                  <div className="text-left">
                    <p className="font-mono text-[11px] text-foreground">Structured brief</p>
                    <p className="text-[10px] text-muted-foreground">Summary · Key points · Actions</p>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden justify-center p-6 sm:flex">
                <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  <span className="text-xs text-muted-foreground">
                    Highlighted lines represent the key information BriefReady surfaces
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
