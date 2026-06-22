import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Code2,
  LayoutPanelTop,
  Menu,
  MessageSquareMore,
  MessageCircle,
  Network,
  Send,
  Settings2,
  X,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { CaseModal } from './components/CaseModal'
import { AboutSection } from './components/AboutSection'
import { CasesShowcase } from './components/CasesShowcase'
import { ContactSection } from './components/ContactSection'
import { ProcessRoute } from './components/ProcessRoute'
import { TaskSolutions } from './components/TaskSolutions'
import type { PortfolioCase } from './data/cases'

const heroVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4'

const navItems = [
  { label: 'Что делаю', href: '#services' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Процесс', href: '#process' },
  { label: 'Обо мне', href: '#about' },
]

const heroProofs = ['Telegram-боты', 'AI-ассистенты', 'Web Apps']

const mobileCapabilities = [
  { label: 'Telegram-боты', icon: MessageSquareMore },
  { label: 'AI-ассистенты', icon: BrainCircuit },
  { label: 'Web Apps', icon: Code2 },
  { label: 'Лендинги', icon: LayoutPanelTop },
  { label: 'Автоматизации', icon: Settings2 },
]

const outcomes = ['Лиды', 'Продажи', 'Поддержка', 'Контент', 'Запись', 'Оплата', 'Память', 'Реактивация']

const metrics = [
  { value: '8+', label: 'запущенных ботов', icon: Bot },
  { value: '500+', label: 'пользователей и 7 000+ запросов за первую неделю', icon: MessageCircle },
  { value: '327 / 222 / 3', label: 'блоков / связей / листа сценариев', icon: Network },
  { value: 'Telegram + VK', label: 'две платформы одного продукта', icon: Send },
]

function App() {
  const [selectedCase, setSelectedCase] = useState<PortfolioCase | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const closeCase = () => setSelectedCase(null)

  return (
    <main className="relative overflow-x-hidden bg-[#100f0d] text-[#eee8de]">
      <section className="bg-[#100f0d] px-3 pt-3 sm:px-5 sm:pt-5 lg:px-8 lg:pt-8">
        <div id="top" className="relative isolate min-h-[46rem] overflow-hidden rounded-[1.7rem] border border-[#eee8de]/35 bg-[#100f0d] sm:min-h-[48rem] lg:h-[calc(100vh-4rem)] lg:min-h-[46rem] lg:max-h-[60rem]">
          <video className="absolute inset-0 h-full w-full object-cover object-center" autoPlay loop muted playsInline preload="metadata">
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#080907]/65 lg:bg-[#080907]/25" />
          <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#080907] via-[#080907]/80 to-transparent" />

          <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-5 py-3 sm:px-7 sm:py-6 lg:px-9">
            <a href="#top" className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#f5ede3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d26b3d] lg:invisible">
              Данил Орлов
            </a>
            <nav className="absolute left-[25%] right-[22%] top-0 hidden h-[4.35rem] items-center justify-center gap-8 rounded-b-[1.7rem] border-x border-b border-[#eee8de]/25 bg-[#080907]/90 px-10 text-xs font-semibold text-[#f5ede3]/90 backdrop-blur-md lg:flex" aria-label="Основная навигация">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="whitespace-nowrap transition-colors hover:text-[#d26b3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d26b3d]">
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="ml-auto grid h-11 w-11 place-items-center border border-[#eee8de]/45 text-[#f5ede3] sm:h-10 sm:w-10 lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Закрыть навигацию' : 'Открыть навигацию'}
            >
              {isMenuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </header>

          {isMenuOpen ? (
            <nav id="mobile-navigation" className="absolute inset-x-4 top-[4.75rem] z-30 border border-[#eee8de]/20 bg-[#100f0d]/95 px-5 py-5 shadow-2xl backdrop-blur-md sm:inset-x-6 lg:hidden" aria-label="Мобильная навигация">
              <div className="flex flex-col gap-4 text-sm">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="text-[#eee8de]" onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <a href="https://t.me/orlovdan1" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-[#d26b3d]" onClick={() => setIsMenuOpen(false)}>
                  Написать в Telegram
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </nav>
          ) : null}

          <motion.div
            className="absolute left-5 right-5 top-[6.75rem] z-10 max-w-[58rem] sm:left-7 sm:right-7 sm:top-32 lg:left-10 lg:right-auto lg:top-[17%]"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.1em] text-[#d26b3d] lg:hidden">AI-продукты для экспертов и Telegram-проектов</p>
            <p className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-[#d26b3d] lg:block">AI-продукты для экспертов, онлайн-школ и Telegram-проектов</p>
            <h1 className="display-font mt-4 max-w-[20rem] text-[2.65rem] leading-[0.96] tracking-[-0.04em] text-[#f2ebe0] sm:text-6xl lg:hidden">
              Запускаю AI-ботов,<br />Web Apps и сайты<br />под задачи бизнеса
            </h1>
            <h1 className="display-font mt-4 hidden max-w-4xl text-[4.25rem] leading-[0.86] tracking-[-0.04em] text-[#f2ebe0] lg:block">
              Проектирую и запускаю AI-ботов, Web Apps и сайты под рабочие бизнес-сценарии
            </h1>
            <div className="mt-5 hidden flex-wrap gap-2 lg:flex">
              {heroProofs.map((proof) => (
                <span key={proof} className="border border-[#eee8de]/30 bg-[#080907]/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#eee8de] backdrop-blur-sm">
                  {proof}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-10">
            <div className="grid items-end gap-7 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-12">
              <motion.h2
                className="hero-display hidden max-w-[66rem] text-[clamp(5rem,8.7vw,8.4rem)] font-semibold leading-[0.72] tracking-[-0.08em] text-[#f2ebe0] lg:block"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="block lg:inline">Данил</span><span className="block lg:ml-[0.16em] lg:inline">Орлов</span>
              </motion.h2>
              <motion.div
                className="max-w-md lg:pb-1"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, delay: 0.4 }}
              >
                <p className="text-[0.95rem] leading-[1.48] text-[#e4ddd2] lg:hidden">
                  Разбираю продукт, аудиторию и воронку. Потом собираю решение, которое помогает продавать, консультировать и автоматизировать рутину.
                </p>
                <p className="hidden text-sm leading-[1.55] text-[#eee8de] lg:block lg:text-[0.96rem]">
                  Разбираюсь в продукте, аудитории и воронке. Потом превращаю это в бота, приложение или сайт, который помогает продавать, консультировать и автоматизировать рутину.
                </p>
                <div className="mt-7 flex flex-col gap-2.5 lg:mt-5">
                  <a href="https://t.me/orlovdan1" target="_blank" rel="noreferrer" className="inline-flex min-h-[3.75rem] w-full items-center justify-between rounded-full bg-[#f2ebe0] py-2 pl-6 pr-2 text-sm font-extrabold text-[#100f0d] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2ebe0] lg:min-h-0">
                    Обсудить проект в Telegram
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#100f0d] text-[#f2ebe0]">
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </a>
                  <a href="#cases" className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border border-[#eee8de]/40 px-5 py-3 text-xs font-bold text-[#eee8de] transition-colors hover:border-[#d26b3d] hover:text-[#d26b3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d26b3d] lg:min-h-0">
                    Смотреть кейсы
                    <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#eee8de]/15 px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 lg:hidden">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e92]">
              <span className="h-px flex-1 bg-[#eee8de]/20" />
              <span>Что я создаю</span>
              <span className="h-px flex-1 bg-[#eee8de]/20" />
            </div>
            <div className="mt-7 grid grid-cols-5 gap-1">
              {mobileCapabilities.map(({ label, icon: Icon }) => (
                <div key={label} className="flex min-w-0 flex-col items-center gap-2 text-center">
                  <Icon aria-hidden="true" className="h-6 w-6 text-[#d26b3d]" strokeWidth={1.55} />
                  <span className="text-[8px] font-semibold leading-[1.15] text-[#d8cec1]">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-y-3 border-y border-[#eee8de]/20 py-4 text-xs font-medium text-[#d8cec1] sm:gap-y-4 sm:text-sm">
            {outcomes.map((outcome, index) => (
              <div key={outcome} className="flex items-center">
                <span>{outcome}</span>
                {index < outcomes.length - 1 ? <ArrowRight aria-hidden="true" className="mx-3 h-4 w-4 text-[#d26b3d] sm:mx-5" strokeWidth={1.4} /> : null}
              </div>
            ))}
          </div>

          <div className="grid gap-px border-x border-[#eee8de]/15 bg-[#eee8de]/15 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map(({ value, label, icon: Icon }) => (
              <div key={value} className="min-h-32 bg-[#100f0d] p-5 sm:p-6">
                <Icon aria-hidden="true" className="h-5 w-5 text-[#d26b3d]" strokeWidth={1.45} />
                <p className="display-font mt-4 text-3xl leading-none text-[#eee8de] sm:text-4xl">{value}</p>
                <p className="mt-2 max-w-56 text-xs leading-relaxed text-[#aaa195]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TaskSolutions />

      <CasesShowcase onOpen={setSelectedCase} />

      <ProcessRoute />

      <AboutSection />

      <ContactSection />

      <footer className="flex flex-col gap-3 bg-[#100f0d] px-5 py-6 text-[10px] uppercase tracking-[0.15em] text-[#867d73] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>Данил Орлов · 2026</span>
        <span>Боты, Web Apps, сайты и AI-продукты</span>
      </footer>

      <CaseModal item={selectedCase} onClose={closeCase} />
    </main>
  )
}

export default App
