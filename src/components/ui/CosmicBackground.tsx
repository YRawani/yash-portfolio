import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  speed: number
  phase: number
  cyan: boolean
}

/** Fixed, lightweight canvas starfield. Static when reduced motion is requested. */
export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars: Star[] = []
    let raf = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, (w * h) / 22000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        speed: Math.random() * 0.05 + 0.01,
        phase: Math.random() * Math.PI * 2,
        cyan: Math.random() < 0.22,
      }))
    }

    let last = 0
    const draw = (t: number) => {
      if (!reduce) raf = requestAnimationFrame(draw)
      if (t - last < 33) return // cap at ~30fps
      last = t
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const alpha = reduce ? 0.6 : 0.25 + 0.75 * Math.abs(Math.sin(t / 1400 + s.phase))
        ctx.globalAlpha = alpha
        ctx.fillStyle = s.cyan ? '#05C8F5' : '#ffffff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
        if (!reduce) {
          s.y -= s.speed
          if (s.y < -2) {
            s.y = h + 2
            s.x = Math.random() * w
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-midnight">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#291957_0%,#160F3B_45%,#100B2E_80%)]" />
      <div className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-electric/10 blur-[80px]" />
      <div className="absolute -right-40 top-2/3 h-[520px] w-[520px] rounded-full bg-highlight/40 blur-[90px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
