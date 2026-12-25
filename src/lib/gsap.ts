import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Observer } from 'gsap/Observer'

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  Flip,
  SplitText,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  Observer,
)

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  Flip,
  SplitText,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  Observer,
}

export const EASE_EDITORIAL = 'power3.out' as const
export const EASE_SMOOTH = 'power2.inOut' as const

export interface Card3DTiltOptions {
  maxTilt?: number
  perspective?: number
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function attach3DCardTilt(
  card: HTMLElement,
  options?: Card3DTiltOptions,
): () => void {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function' ||
    prefersReducedMotion() ||
    !window.matchMedia('(pointer: fine)').matches
  ) {
    return () => {}
  }

  const maxTilt = options?.maxTilt ?? 7
  const perspective = options?.perspective ?? 1100

  gsap.set(card, { transformPerspective: perspective })

  const rotateXTo = gsap.quickTo(card, 'rotationX', {
    duration: 0.45,
    ease: EASE_EDITORIAL,
    overwrite: 'auto',
  })
  const rotateYTo = gsap.quickTo(card, 'rotationY', {
    duration: 0.45,
    ease: EASE_EDITORIAL,
    overwrite: 'auto',
  })

  const updateTilt = (event: PointerEvent) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
      return
    }
    const rect = card.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))

    const nextRotX = (0.5 - py) * 2 * maxTilt
    const nextRotY = (px - 0.5) * 2 * maxTilt

    rotateXTo(nextRotX)
    rotateYTo(nextRotY)

    card.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`)
    card.style.setProperty('--my', `${(py * 100).toFixed(2)}%`)
    card.style.setProperty('--sheen-opacity', '1')
  }

  const resetTilt = () => {
    rotateXTo(0)
    rotateYTo(0)
    card.style.setProperty('--sheen-opacity', '0')
  }

  card.addEventListener('pointerenter', updateTilt, { passive: true })
  card.addEventListener('pointermove', updateTilt, { passive: true })
  card.addEventListener('pointerleave', resetTilt, { passive: true })
  card.addEventListener('pointercancel', resetTilt, { passive: true })

  return () => {
    card.removeEventListener('pointerenter', updateTilt)
    card.removeEventListener('pointermove', updateTilt)
    card.removeEventListener('pointerleave', resetTilt)
    card.removeEventListener('pointercancel', resetTilt)

    rotateXTo.tween.kill()
    rotateYTo.tween.kill()
    gsap.set(card, { rotationX: 0, rotationY: 0 })

    card.style.removeProperty('--mx')
    card.style.removeProperty('--my')
    card.style.removeProperty('--sheen-opacity')
  }
}
