import {
  ChevronDown,
  LayoutGrid,
  MessageCircle,
  PenLine,
  Send,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import taskLamp from '../assets/tasks-lamp.png'

type Task = {
  id: string
  number: string
  title: string
  solution: string
  result: string
  icon: LucideIcon
}

const tasks: Task[] = [
  {
    id: 'leads',
    number: '01',
    title: 'Нужно принимать заявки',
    solution: 'Telegram-бот с анкетой, логикой, уведомлениями и CRM-структурой.',
    result: 'Заявки не теряются, а команда быстрее обрабатывает входящий поток.',
    icon: MessageCircle,
  },
  {
    id: 'consult',
    number: '02',
    title: 'Нужно консультировать',
    solution: 'AI-ассистент по базе знаний, который держит контекст и передаёт горячих лидов.',
    result: 'Пользователь быстрее получает ответ, а команда тратит меньше времени на рутину.',
    icon: UserRound,
  },
  {
    id: 'sales',
    number: '03',
    title: 'Нужно продавать продукт',
    solution: 'Воронка в Telegram: прогрев, сценарии, оплата и реактивация.',
    result: 'Продажи становятся системнее, а путь клиента — понятнее.',
    icon: Send,
  },
  {
    id: 'app',
    number: '04',
    title: 'Нужно приложение',
    solution: 'Web App или Telegram Web App под конкретный пользовательский сценарий.',
    result: 'У бизнеса появляется удобный инструмент, а у пользователя — понятный интерфейс.',
    icon: LayoutGrid,
  },
  {
    id: 'idea',
    number: '05',
    title: 'Нужно упаковать идею',
    solution: 'Сайт или лендинг: структура, тексты и путь до заявки.',
    result: 'Идея становится понятной, убедительной и готовой к запуску.',
    icon: PenLine,
  },
]

function TaskDesktopCard({ task, isActive, onSelect }: { task: Task; isActive: boolean; onSelect: () => void }) {
  const Icon = task.icon

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group hidden w-full min-h-[9.5rem] grid-cols-[8rem_minmax(11.5rem,0.92fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-4 rounded-[1.25rem] border p-5 text-left transition-all duration-300 md:grid lg:p-6 ${
        isActive
          ? 'border-[#d97933]/75 bg-[#17130f] shadow-[0_0_0_1px_rgba(217,121,51,0.15),0_0_32px_rgba(217,121,51,0.12)]'
          : 'border-[#eee8de]/[0.12] bg-[linear-gradient(135deg,rgba(255,255,255,0.025),rgba(255,255,255,0.008))] hover:border-[#eee8de]/25 hover:bg-[#151311]'
      }`}
      aria-pressed={isActive}
    >
      <div className="flex items-center gap-3">
        <span className="text-base font-medium text-[#d97933]">{task.number}</span>
        <span className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${isActive ? 'border-[#d97933]/35 bg-[#d97933]/10 text-[#e88a46]' : 'border-[#eee8de]/10 bg-[#eee8de]/[0.025] text-[#d97933]'}`}>
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.55} />
        </span>
      </div>
      <h3 className="display-font text-[1.8rem] leading-[1.02] text-[#eee8de] lg:text-[1.95rem]">{task.title}</h3>
      <div className="border-l border-[#eee8de]/15 pl-5">
        <p className="display-font text-sm font-medium text-[#d97933]">Как решаю</p>
        <p className="mt-3 text-sm leading-[1.55] text-[#d5ccc0]">{task.solution}</p>
      </div>
      <div className="border-l border-[#eee8de]/15 pl-5">
        <p className="display-font text-sm font-medium text-[#d97933]">Что получает клиент</p>
        <p className="mt-3 text-sm leading-[1.55] text-[#d5ccc0]">{task.result}</p>
      </div>
    </button>
  )
}

function TaskMobileCard({ task, isActive, onSelect }: { task: Task; isActive: boolean; onSelect: () => void }) {
  const Icon = task.icon

  return (
    <article className={`rounded-2xl border transition-colors md:hidden ${isActive ? 'border-[#d97933]/60 bg-[#17130f]' : 'border-[#eee8de]/15 bg-[#141210]'}`}>
      <button
        type="button"
        onClick={onSelect}
        className="grid w-full grid-cols-[2rem_2.5rem_1fr_1.25rem] items-center gap-3 p-5 text-left"
        aria-expanded={isActive}
        aria-controls={`task-${task.id}-details`}
      >
        <span className="text-sm font-medium text-[#d97933]">{task.number}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d97933]/25 bg-[#d97933]/10 text-[#d97933]">
          <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <span className="display-font text-2xl leading-[1.02] text-[#eee8de]">{task.title}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 text-[#d97933] transition-transform ${isActive ? 'rotate-180' : ''}`} strokeWidth={1.8} />
      </button>
      {isActive ? (
        <div id={`task-${task.id}-details`} className="grid gap-5 border-t border-[#eee8de]/10 px-5 pb-5 pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#d97933]">Как решаю</p>
            <p className="mt-2 text-sm leading-relaxed text-[#d5ccc0]">{task.solution}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#d97933]">Что получает клиент</p>
            <p className="mt-2 text-sm leading-relaxed text-[#d5ccc0]">{task.result}</p>
          </div>
        </div>
      ) : null}
    </article>
  )
}

export function TaskSolutions() {
  const [activeTask, setActiveTask] = useState(tasks[1].id)

  return (
    <section id="services" className="relative isolate overflow-hidden border-b border-[#eee8de]/15 bg-[#0b0b0b] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 xl:px-[5.5vw] xl:py-16">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-10" />
      <div className="pointer-events-none absolute -bottom-64 -left-52 h-[44rem] w-[44rem] rounded-full bg-[#d97933]/10 blur-[9rem]" />
      <div className="relative mx-auto grid w-full max-w-none gap-12 xl:grid-cols-[0.75fr_1.65fr] xl:gap-12">
        <div className="relative min-h-[29rem] min-w-0 overflow-hidden rounded-[1.25rem] border border-[#eee8de]/10 bg-[#0d0c0a] xl:min-h-0 xl:overflow-visible xl:rounded-none xl:border-0 xl:bg-transparent">
          <img src={taskLamp} alt="" className="task-lamp absolute inset-x-0 bottom-0 hidden h-auto w-full scale-[1.035] object-contain object-bottom opacity-35 blur-xl xl:-bottom-14 xl:block" />
          <img src={taskLamp} alt="" className="task-lamp absolute inset-x-0 bottom-0 hidden h-auto w-full object-contain object-bottom opacity-80 xl:-bottom-14 xl:block" />
          <div className="absolute inset-0 hidden bg-gradient-to-b from-[#0b0b0b]/92 via-[#0b0b0b]/58 to-transparent xl:block" />
          <div className="relative z-10 p-6 sm:p-8 xl:px-0 xl:pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d97933]">Что делаю</p>
            <h2 className="display-font mt-6 max-w-md text-[2.25rem] leading-[0.98] text-[#eee8de] sm:text-6xl sm:leading-[0.91] xl:max-w-none xl:text-[3.85rem]"><span className="xl:hidden">Сначала понимаю задачу. Потом подбираю формат решения.</span><span className="hidden xl:inline"><span className="whitespace-nowrap">Сначала</span><br /><span className="whitespace-nowrap">понимаю задачу.</span><br /><span className="whitespace-nowrap">Потом подбираю</span><br /><span className="whitespace-nowrap">формат решения.</span></span></h2>
            <div className="mt-9 h-px w-48 bg-[#d97933]/60 shadow-[0_0_14px_rgba(217,121,51,0.55)] xl:mt-[3.75rem]" />
            <p className="mt-8 max-w-sm text-base leading-[1.58] text-[#b8ada0] sm:text-lg xl:mt-10 xl:max-w-[22rem]">Ко мне приходят не с запросом на конкретную технологию, а с задачей бизнеса. Я разбираюсь в контексте, подбираю подходящий формат и реализую решение, которое даёт результат.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {tasks.map((task) => (
            <div key={task.id}>
              <TaskDesktopCard task={task} isActive={activeTask === task.id} onSelect={() => setActiveTask(task.id)} />
              <TaskMobileCard task={task} isActive={activeTask === task.id} onSelect={() => setActiveTask(task.id)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
