import { useEffect, useRef } from 'react'

// Globo em wireframe (lima) girando em canvas — elemento decorativo do hero.
export default function Globe({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let angle = 0.6

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // Pontos distribuídos na esfera (espiral de Fibonacci)
    const N = 900
    const points = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const phi = i * Math.PI * (3 - Math.sqrt(5))
      return [Math.cos(phi) * r, y, Math.sin(phi) * r]
    })

    const tilt = 0.35
    const project = ([x, y, z], R, cx, cy) => {
      const cosA = Math.cos(angle)
      const sinA = Math.sin(angle)
      const x1 = x * cosA + z * sinA
      const z1 = -x * sinA + z * cosA
      const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt)
      const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt)
      return [cx + x1 * R, cy + y2 * R, z2]
    }

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const R = Math.min(width, height) * 0.42
      const cx = width / 2
      const cy = height / 2
      ctx.clearRect(0, 0, width, height)

      // Halo
      const glow = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.35)
      glow.addColorStop(0, 'rgba(198,255,61,0.10)')
      glow.addColorStop(1, 'rgba(198,255,61,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // Meridianos e paralelos
      ctx.lineWidth = 0.8
      const segs = 64
      const drawPath = (fn) => {
        for (let k = 0; k < segs; k++) {
          const a = fn(k / segs)
          const b = fn((k + 1) / segs)
          const pa = project(a, R, cx, cy)
          const pb = project(b, R, cx, cy)
          const front = (pa[2] + pb[2]) / 2
          ctx.strokeStyle = `rgba(198,255,61,${front > 0 ? 0.42 : 0.08})`
          ctx.beginPath()
          ctx.moveTo(pa[0], pa[1])
          ctx.lineTo(pb[0], pb[1])
          ctx.stroke()
        }
      }
      for (let m = 0; m < 12; m++) {
        const lon = (m / 12) * Math.PI
        drawPath((u) => {
          const th = u * Math.PI * 2
          return [Math.cos(th) * Math.cos(lon), Math.sin(th), Math.cos(th) * Math.sin(lon)]
        })
      }
      for (let l = 1; l < 9; l++) {
        const lat = -Math.PI / 2 + (l / 9) * Math.PI
        drawPath((u) => {
          const th = u * Math.PI * 2
          return [Math.cos(lat) * Math.cos(th), Math.sin(lat), Math.cos(lat) * Math.sin(th)]
        })
      }

      // Pontos
      for (const pt of points) {
        const [x, y, z] = project(pt, R, cx, cy)
        if (z < 0) continue
        ctx.fillStyle = `rgba(198,255,61,${0.25 + z * 0.6})`
        ctx.fillRect(x, y, 1.4, 1.4)
      }

      // Borda
      ctx.strokeStyle = 'rgba(198,255,61,0.55)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.stroke()

      if (running) {
        angle += 0.0025
        frame = requestAnimationFrame(draw)
      }
    }

    // Só anima quando o canvas está visível na tela e a aba está ativa (economiza bateria).
    let onScreen = false
    let running = false
    const update = () => {
      const shouldRun = !reduce && onScreen && document.visibilityState === 'visible'
      if (shouldRun === running) return
      running = shouldRun
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', update)

    resize()
    draw()
    const ro = new ResizeObserver(() => {
      resize()
      if (!running) draw()
    })
    ro.observe(canvas)
    return () => {
      running = false
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
