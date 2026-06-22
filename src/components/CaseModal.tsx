import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { PortfolioCase } from '../data/cases'

type CaseModalProps = {
  item: PortfolioCase | null
  onClose: () => void
}

export function CaseModal({ item, onClose }: CaseModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!item) return

    const previousOverflow = document.body.style.overflow
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const dialog = document.querySelector<HTMLElement>('[role="dialog"]')
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#100f0d]/90 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#eee8de]/20 bg-[#181613] md:grid-cols-[0.85fr_1.15fr]"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 16, scale: reducedMotion ? 1 : 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 12, scale: reducedMotion ? 1 : 0.99 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="min-h-[16rem] bg-[#100f0d] md:min-h-full">
              <img src={item.cover} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-6 sm:p-9 md:p-10">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-[#eee8de]/30 bg-[#181613] text-[#eee8de] transition-colors hover:border-[#d26b3d] hover:text-[#d26b3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d26b3d]"
                aria-label="Закрыть кейс"
              >
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <p className="pr-12 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d26b3d]">{item.label}</p>
              <h2 id="case-title" className="display-font mt-3 pr-12 text-5xl leading-[0.86] text-[#eee8de] sm:text-6xl">{item.title}</h2>
              <p className="mt-4 text-xs uppercase tracking-[0.13em] text-[#a89e92]">{item.platforms.join(' + ')}</p>

              <div className="mt-9 grid gap-7 text-sm leading-relaxed text-[#c9c1b6] sm:grid-cols-2">
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d26b3d]">Задача</h3>
                  <p className="mt-2">{item.task}</p>
                </div>
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d26b3d]">Решение</h3>
                  <p className="mt-2">{item.solution}</p>
                </div>
              </div>

              <div className="mt-8 border-y border-[#eee8de]/15 py-6">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d26b3d]">Что внутри</h3>
                <ul className="mt-4 space-y-3">
                  {item.mechanics.map((mechanic) => (
                    <li key={mechanic} className="flex gap-3 text-sm leading-relaxed text-[#d6cec3]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#d26b3d]" strokeWidth={1.6} />
                      <span>{mechanic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex gap-3">
                <ArrowUpRight aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#d26b3d]" strokeWidth={1.5} />
                <p className="text-sm leading-relaxed text-[#eee8de]">{item.proof}</p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
