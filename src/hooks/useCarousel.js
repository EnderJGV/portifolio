import { useEffect, useState } from 'react'

// Acompanha um carrossel .snap-row: retorna o slide atual e uma função para ir a um slide.
export function useCarousel(trackRef, count) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const slide = track.firstElementChild
        if (!slide) return
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0
        const step = slide.getBoundingClientRect().width + gap
        setIndex(Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / step))))
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
    }
  }, [trackRef, count])

  const goTo = (i) => {
    const track = trackRef.current
    const slide = track?.children[i]
    if (!slide) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
  }

  return { index, goTo }
}
