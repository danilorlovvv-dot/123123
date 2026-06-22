import {
  Boxes,
  ChevronDown,
  CircleCheck,
  Code2,
  GitBranch,
  Target,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import processPedestal from '../assets/process-pedestal.png'

type ProcessStep = {
  id: string
  number: string
  title: string
  action: string
  result: string
  icon: LucideIcon
}

const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Разбираю задачу',
    action:
      'Смотрю, где сейчас теряются люди, деньги или время. Формулирую одно конкретное действие, к которому должен привести продукт.',
    result: 'Понимание цели, аудитории, точки входа и главного действия пользователя.',
    icon: Target,
  },
  {
    id: 'scenario',
    number: '02',
    title: 'Проектирую сценарий',
    action:
      'Определяю точки входа, ветвления, вопросы, предложения и момент, где нужен живой специалист.',
    result: 'Понятная карта пути: от первого касания до заявки, оплаты или записи.',
    icon: GitBranch,
  },
  {
    id: 'structure',
    number: '03',
    title: 'Собираю структуру',
    action:
      'Фиксирую путь пользователя, контент, данные, роли, админские процессы и логику хранения информации.',
    result: 'Скелет продукта: что где находится, как связано и кто за что отвечает.',
    icon: Boxes,
  },
  {
    id: 'build',
    number: '04',
    title: 'Подключаю AI и web',
    action:
      'Собираю бота, Web App или сайт с нужными интеграциями, памятью, оплатой, уведомлениями и базой знаний.',
    result: 'Рабочий продукт, который уже можно тестировать на реальных сценариях.',
    icon: Code2,
  },
  {
    id: 'test',
    number: '05',
    title: 'Тестирую путь пользователя',
    action:
      'Прохожу сценарий от первого касания до нужного действия и убираю лишние шаги, тупики и непонятные места.',
    result: 'Пользовательский путь становится проще, быстрее и понятнее.',
    icon: CircleCheck,
  },
  {
    id: 'launch',
    number: '06',
    title: 'Запускаю и докручиваю',
    action:
      'Смотрю на поведение людей, подключаю рассылки, реактивацию и усиливаю то, что влияет на результат.',
    result: 'Продукт не просто запущен, а начинает работать как часть воронки.',
    icon: TrendingUp,
  },
]

function DesktopStep({ step }: { step: ProcessStep }) {
  const Icon = step.icon

  return (
    <article className="group relative grid h-[7.75rem] grid-cols-[4.25rem_minmax(0,1fr)_17.5rem] items-center gap-5 rounded-[1.15rem] border border-[#eee8de]/[0.14] bg-[linear-gradient(110deg,rgba(255,255,255,0.027),rgba(255,255,255,0.008))] px-5 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d97933]/65 hover:bg-[#12100e] hover:shadow-[0_22px_52px_rgba(217,121,51,0.08)] xl:px-6">
      <span className="absolute -left-[3.62rem] top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-[#d97933]/45 bg-[#17110d] shadow-[0_0_0_5px_rgba(8,8,7,0.94),0_0_17px_rgba(217,121,51,0.35)]">
        <span className="h-2 w-2 rounded-full bg-[#e27d3a]" />
      </span>
      <span className="pointer-events-none absolute -left-8 top-1/2 h-px w-8 -translate-y-1/2 border-t border-dashed border-[#d97933]/70" />

      <p className="border-r border-[#eee8de]/10 pr-4 text-[2rem] font-normal leading-none text-[#e27d3a] [font-family:'Cormorant_Garamond',Georgia,serif] xl:text-[2.3rem]">
        {step.number}
      </p>

      <div className="min-w-0">
        <h3 className="display-font text-[1.65rem] leading-[0.95] text-[#f0e8dc] xl:text-[1.82rem]">{step.title}</h3>
        <p className="mt-2 max-w-[34rem] text-[0.78rem] leading-[1.42] text-[#b9afa2] xl:text-[0.84rem]">{step.action}</p>
      </div>

      <div className="flex min-h-[5.4rem] items-center gap-4 rounded-xl border border-[#eee8de]/10 bg-[#0c0b0a]/72 px-4 py-3 transition-colors group-hover:border-[#d97933]/25">
        <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-[#d97933]" strokeWidth={1.35} />
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#d97933]">На выходе</p>
          <p className="mt-2 text-[0.77rem] leading-[1.35] text-[#d8cec2] xl:text-[0.82rem]">{step.result}</p>
        </div>
      </div>
    </article>
  )
}

function MobileStep({ step, isOpen, onToggle }: { step: ProcessStep; isOpen: boolean; onToggle: () => void }) {
  const Icon = step.icon

  return (
    <article className={`overflow-hidden rounded-[1.1rem] border transition-colors ${isOpen ? 'border-[#d97933]/55 bg-[#15120f]' : 'border-[#eee8de]/15 bg-[#0c0b0a]/80'}`}>
      <button
        type="button"
        onClick={onToggle}
        className="grid w-full grid-cols-[3rem_1fr_1.4rem] items-center gap-3 p-5 text-left"
        aria-expanded={isOpen}
        aria-controls={`process-${step.id}-details`}
      >
        <span className="text-[1.8rem] leading-none text-[#e27d3a] [font-family:'Cormorant_Garamond',Georgia,serif]">{step.number}</span>
        <span className="display-font text-[1.7rem] leading-[0.95] text-[#eee8de]">{step.title}</span>
        <ChevronDown aria-hidden="true" className={`h-5 w-5 text-[#d97933] transition-transform ${isOpen ? 'rotate-180' : ''}`} strokeWidth={1.7} />
      </button>
      {isOpen ? (
        <div id={`process-${step.id}-details`} className="border-t border-[#eee8de]/10 px-5 pb-5 pt-4">
          <p className="text-sm leading-relaxed text-[#b9afa2]">{step.action}</p>
          <div className="mt-5 flex gap-3 border-t border-[#eee8de]/10 pt-4">
            <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#d97933]" strokeWidth={1.45} />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#d97933]">На выходе</p>
              <p className="mt-2 text-sm leading-relaxed text-[#e1d7cb]">{step.result}</p>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  )
}

export function ProcessRoute() {
  const [openStep, setOpenStep] = useState(processSteps[0].id)

  return (
    <section id="process" className="relative isolate overflow-hidden border-y border-[#eee8de]/10 bg-[#080807] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:pl-[5.5vw] xl:pr-[6.7vw] xl:py-16">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.075]" />
      <div className="pointer-events-none absolute -bottom-72 -left-56 h-[42rem] w-[42rem] rounded-full bg-[#d97933]/[0.11] blur-[8rem]" />
      <img src={processPedestal} alt="" className="pointer-events-none absolute -bottom-10 -left-12 hidden w-[43rem] max-w-none opacity-50 mix-blend-screen lg:block xl:-left-24 xl:w-[48rem]" />

      <div className="relative mx-auto grid w-full max-w-none gap-12 lg:grid-cols-[1fr_1.86fr] lg:gap-12">
        <div className="relative lg:pt-32">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d97933]">Как работаю</p>
          <h2 className="display-font mt-7 max-w-[33rem] text-[3rem] leading-[0.91] tracking-[-0.03em] text-[#eee8de] sm:text-6xl lg:text-[4.35rem]">
            <span className="block">Сначала логика.</span>
            <span className="block">Потом интерфейс</span>
            <span className="block">и код.</span>
          </h2>
          <p className="mt-12 max-w-[28rem] text-[0.98rem] leading-[1.58] text-[#b8ada0]">
            Я не начинаю с кнопок, экранов и технологий. Сначала разбираю, какое действие должен совершить человек: оставить заявку, купить, записаться, получить ответ или дойти до нужного решения.
          </p>
          <p className="mt-5 max-w-[28rem] text-[0.92rem] leading-[1.58] text-[#a89e92]">
            После этого собираю сценарий, интерфейс и техническую логику так, чтобы продукт был понятен пользователю и полезен бизнесу.
          </p>
          <span className="mt-8 inline-flex rounded-full border border-[#d97933]/35 bg-[#d97933]/[0.055] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-[#d97933] lg:mt-10">От задачи до работающего продукта</span>
        </div>

        <div className="relative lg:pl-14">
          <div className="absolute bottom-7 left-3 top-7 hidden w-px bg-gradient-to-b from-[#d97933]/70 via-[#d97933]/30 to-[#eee8de]/10 lg:block" />
          <div className="hidden space-y-4 lg:block">
            {processSteps.map((step) => <DesktopStep key={step.id} step={step} />)}
          </div>
          <div className="space-y-3 lg:hidden">
            {processSteps.map((step) => (
              <MobileStep key={step.id} step={step} isOpen={openStep === step.id} onToggle={() => setOpenStep((current) => (current === step.id ? '' : step.id))} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
