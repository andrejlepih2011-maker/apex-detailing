import { useRef, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// Only the portable edition includes an embedded image dictionary.
const embedded: Record<string, string> | null = JSON.parse(
  document.getElementById('apex-photos')?.textContent || 'null'
)

export function photoURL(file: string) {
  return embedded?.[file.replace(/-sm$/, '')] ?? './img/' + file + '.webp'
}

export const sections = [
  ['services', 'Услуги'], ['works', 'Работы'], ['calculator', 'Калькулятор'],
  ['about', 'О студии'], ['contacts', 'Контакты'],
]

export function Logo({ close }: { close?: () => void }) {
  return <a className="brand" href="#top" onClick={close} aria-label="APEX, в начало страницы">
    <svg viewBox="0 0 170 34" fill="currentColor" aria-hidden="true">
      <path d="M0 33 29 1h12l9 32H38.5L33 10 13.5 33Zm20 0 6.8-7.7H33l2 7.7Z" />
      <path fillRule="evenodd" d="M51 33 59.4 1h28.2c7.4 0 10.1 3.2 8.3 10.1l-.5 2c-1.6 6.2-5.3 9.5-13 9.5H64.5L61.8 33Zm15.5-18.1h15.1c1.9 0 2.8-.7 3.3-2.5l.2-.8c.5-1.8-.3-2.5-2-2.5H68Z"/>
      <path d="M94 33 102.4 1h34l-2.1 7.9h-23.4l-1.2 4.6h21l-1.8 6.9h-21l-1.2 4.7H130l-2.1 7.9Z"/>
      <path d="M127.8 33 145 17 136.5 1h12.1l5.8 11.6L165 33h-12l-4.9-10-10 10Z"/>
      <path fill="var(--accent)" d="m154 8.2 7.5-7.2H170l-13 12.8Z"/>
    </svg>
  </a>
}

export function Photo({ file, alt, sizes = '(max-width: 760px) 96vw, 48vw', className = '' }: {
  file: string; alt: string; sizes?: string; className?: string
}) {
  const full = ['wheel', 'cabin', 'hero'].includes(file)
  const width = full ? 1672 : file === 'studio' ? 1122 : ['before', 'after'].includes(file) ? 1500 : 1448
  const sources = photoURL(file + '-sm') + ' ' + (full ? 940 : 760) + 'w, ' + photoURL(file) + ' ' + width + 'w'
  return <img loading="lazy" decoding="async" className={className} alt={alt} src={photoURL(file)}
    srcSet={sources} sizes={sizes} />
}

export function useSwipe(step: (dir: number) => void) {
  const start = useRef<{x: number; y: number} | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0]
      start.current = event.touches.length === 1 ? {x: touch.clientX, y: touch.clientY} : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const {clientX, clientY} = event.changedTouches[0]
      const dx = clientX - start.current.x, dy = clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) step(dx > 0 ? -1 : 1)
    }
  }
}

export function Arrows({ step, label }: {step: (i: number) => void; label: string}) {
  return <div className="arrows">
    <button className="circle" aria-label={'Предыдущий ' + label} onClick={() => step(-1)}><ArrowLeft /></button>
    <button className="circle" aria-label={'Следующий ' + label} onClick={() => step(1)}><ArrowRight /></button>
  </div>
}

export const pad = (i: number) => String(i).padStart(2, '0')

