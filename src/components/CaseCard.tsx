import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { PortfolioCase } from '../data/cases'

type CaseCardProps = {
  item: PortfolioCase
  index: number
  onOpen: (item: PortfolioCase) => void
}

export function CaseCard({ item, index, onOpen }: CaseCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative overflow-hidden border border-[#eee8de]/15 bg-[#181613] text-left transition-colors hover:border-[#d26b3d]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d26b3d]"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: Math.min(index * 0.045, 0.28), ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Открыть кейс: ${item.title}`}
    >
      <div className="relative aspect-[1.58] overflow-hidden bg-[#100f0d]">
        <img src={item.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" />
        <span className="absolute left-4 top-4 border border-[#eee8de]/35 bg-[#100f0d]/65 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#eee8de] backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex min-h-[13.75rem] flex-col justify-between border-t border-[#eee8de]/15 p-5 sm:p-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d26b3d]">{item.label}</p>
          <h3 className="display-font mt-2 text-[2rem] leading-[0.9] text-[#eee8de] sm:text-[2.25rem]">{item.title}</h3>
          <p className="mt-3 min-h-[3.9rem] max-w-xl text-xs leading-relaxed text-[#b9b1a7] sm:text-sm">{item.summary}</p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#eee8de]/15 pt-3">
          <span className="text-[10px] uppercase tracking-[0.13em] text-[#a89e92]">{item.platforms.join(' + ')}</span>
          <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#d26b3d] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} />
        </div>
      </div>
    </motion.button>
  )
}
