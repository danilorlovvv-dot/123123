import { ArrowUpRight } from 'lucide-react'
import { portfolioCases, type PortfolioCase } from '../data/cases'

type CasesShowcaseProps = {
  onOpen: (item: PortfolioCase) => void
}

const caseById = new Map(portfolioCases.map((item) => [item.id, item]))

const orderedCases = ['astrobot', 'ksenia-basai', 'alena', 'ai-diary', 'apex-bio', 'publishing', 'tg-smi']
  .map((id) => caseById.get(id))
  .filter((item): item is PortfolioCase => Boolean(item))

const caseTags: Record<string, string[]> = {
  astrobot: ['Telegram', 'VK', 'Подписки'],
  'ksenia-basai': ['Telegram', 'Воронки', 'AI'],
  alena: ['Telegram', 'Диагностика', 'Запись'],
  'ai-diary': ['Telegram', 'AI', 'Психология'],
  'apex-bio': ['Telegram', 'Python', 'Метрики'],
  publishing: ['Telegram', 'Автоматизация', 'Команды'],
  'tg-smi': ['Telegram', 'AI', 'Парсинг'],
}

function CaseTags({ item }: { item: PortfolioCase }) {
  return (
    <div className="flex flex-wrap gap-2">
      {caseTags[item.id].map((tag) => (
        <span key={tag} className="border border-white/[0.09] bg-white/[0.025] px-2.5 py-1.5 text-[10px] text-[#b8ada0]">
          {tag}
        </span>
      ))}
    </div>
  )
}

function LargeCase({ item, number, onOpen }: { item: PortfolioCase; number: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group grid min-h-[22.5rem] overflow-hidden rounded-[0.85rem] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.012))] text-left transition duration-300 hover:-translate-y-1 hover:border-[#d97832]/60 hover:shadow-[0_24px_70px_rgba(0,0,0,0.4),0_0_44px_rgba(217,120,50,0.09)] sm:grid-cols-[0.82fr_1.18fr] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97832]"
      aria-label={`Открыть кейс: ${item.title}`}
    >
      <div className="relative z-10 flex min-w-0 flex-col p-6">
        <span className="grid h-7 w-7 place-items-center rounded border border-white/[0.12] text-[10px] font-medium text-[#f3eadf]">{number}</span>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d97832]">{item.label}</p>
        <h3 className="display-font mt-2 text-[2.5rem] leading-[0.9] text-[#f3eadf] sm:text-[2.9rem]">{item.title}</h3>
        <p className="mt-4 max-w-[20rem] text-sm leading-[1.55] text-[#b8ada0]">{item.summary}</p>
        <div className="mt-5"><CaseTags item={item} /></div>
        <span className="mt-auto inline-flex items-center gap-3 pt-7 text-sm font-medium text-[#d97832]">
          Смотреть кейс
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.6} />
        </span>
      </div>
      <div className="relative min-h-[15rem] overflow-hidden bg-[#0b0b0a] sm:min-h-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(217,120,50,0.11),transparent_48%)]" />
        <img src={item.cover} alt="" className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-[#12110f] to-transparent sm:block" />
      </div>
    </button>
  )
}

function CompactCase({ item, number, onOpen }: { item: PortfolioCase; number: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex min-h-[24rem] flex-col rounded-[0.8rem] border border-white/[0.09] bg-[#12110f]/90 p-3.5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#d97832]/55 hover:shadow-[0_20px_58px_rgba(0,0,0,0.38),0_0_34px_rgba(217,120,50,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d97832]"
      aria-label={`Открыть кейс: ${item.title}`}
    >
      <div className="relative aspect-[1.63] overflow-hidden rounded-[0.45rem] bg-[#ebe0d1]/10">
        <img src={item.cover} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
        <span className="absolute left-2.5 top-2.5 grid h-6 min-w-6 place-items-center rounded border border-white/[0.2] bg-[#0b0b0a]/75 px-1 text-[9px] font-semibold text-[#f3eadf] backdrop-blur">{number}</span>
      </div>
      <div className="flex flex-1 flex-col px-0.5 pt-4">
        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#d97832]">{item.label}</p>
        <h3 className="display-font mt-2 text-[2rem] leading-[0.9] text-[#f3eadf]">{item.title}</h3>
        <p className="mt-3 text-xs leading-[1.52] text-[#b8ada0]">{item.summary}</p>
        <div className="mt-auto pt-4"><CaseTags item={item} /></div>
      </div>
    </button>
  )
}

export function CasesShowcase({ onOpen }: CasesShowcaseProps) {
  const [astrobot, ksenia, ...otherCases] = orderedCases

  return (
    <section id="cases" className="relative overflow-hidden bg-[#080807] px-5 py-20 text-[#f3eadf] sm:px-8 sm:py-24 lg:px-10 lg:pb-28 lg:pt-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(217,120,50,0.08),transparent_28%),radial-gradient(circle_at_80%_90%,rgba(217,120,50,0.06),transparent_30%)]" />
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="relative mx-auto max-w-[1600px]">
        <div className="mb-5 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d97832]">Кейсы</p>
            <h2 className="display-font mt-5 text-5xl leading-none sm:text-6xl">Кейсы</h2>
          </div>
          <a href="#contacts" className="hidden items-center gap-3 text-sm text-[#d5ccc0] transition-colors hover:text-[#d97832] sm:inline-flex">
            Смотреть все кейсы
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#d97832]" strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <LargeCase item={astrobot} number="01" onOpen={() => onOpen(astrobot)} />
          <LargeCase item={ksenia} number="02" onOpen={() => onOpen(ksenia)} />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {otherCases.map((item, index) => (
            <CompactCase key={item.id} item={item} number={String(index + 3).padStart(2, '0')} onOpen={() => onOpen(item)} />
          ))}
        </div>
      </div>
    </section>
  )
}
