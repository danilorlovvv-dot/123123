import {
  Boxes,
  BrainCircuit,
  Flag,
  Network,
  Rocket,
  Send,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

type AboutPoint = {
  text: string
  icon: LucideIcon
}

type AboutMetric = {
  text: string
  icon: LucideIcon
}

const aboutPoints: AboutPoint[] = [
  {
    text: 'Моя сильная сторона — не просто собрать инструмент, а понять, как он должен работать внутри продукта, воронки и пользовательского сценария.',
    icon: Boxes,
  },
  {
    text: 'Я думаю не экранами, а логикой: какое действие должен совершить человек, как его к нему подвести и как превратить это в работающий продукт.',
    icon: Send,
  },
  {
    text: 'До разработки я несколько лет работал с Telegram-аудиториями, воронками и креативами. Поэтому смотрю на продукт не только как разработчик, но и как человек, который понимает путь клиента и продажи.',
    icon: Network,
  },
]

const aboutMetrics: AboutMetric[] = [
  { text: '8+ запущенных ботов', icon: Rocket },
  { text: 'Telegram + Web Apps + сайты', icon: Send },
  { text: 'Сценарии, воронки, AI-логика', icon: BrainCircuit },
  { text: 'От идеи до запуска', icon: Flag },
]

const commonBuilds = ['Telegram-боты', 'AI-ассистенты', 'Web Apps', 'Лендинги']

export function AboutSection() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-[#100f0d] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 xl:px-[5.5vw] xl:py-32">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.055]" />
      <div className="pointer-events-none absolute right-[6%] top-[18%] h-[23rem] w-[23rem] rounded-full bg-[#d97933]/[0.055] blur-[8rem]" />

      <div className="relative mx-auto max-w-none">
        <div className="grid gap-14 lg:grid-cols-[0.76fr_1.5fr] lg:gap-24 xl:grid-cols-[0.83fr_1.5fr]">
          <div className="lg:pt-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d97933]">Обо мне</p>
            <h2 className="display-font mt-8 text-[4.25rem] leading-[0.78] tracking-[-0.035em] text-[#eee8de] sm:text-[5.25rem] lg:text-[6.3rem]">
              <span className="block">Данил</span>
              <span className="block">Орлов.</span>
            </h2>
            <div className="mt-10 flex items-center gap-2.5 lg:mt-14">
              <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-[#d97933]" strokeWidth={1.45} />
              <span className="h-px w-full max-w-[16rem] bg-gradient-to-r from-[#d97933] to-[#d97933]/0" />
            </div>
          </div>

          <div className="max-w-[60rem]">
            <p className="max-w-[58rem] text-[1.85rem] leading-[1.15] tracking-[-0.03em] text-[#f0e8dd] sm:text-[2.2rem] xl:text-[2.1rem]">
              <span className="block">Проектирую AI-ботов, Web Apps и сайты</span>
              <span className="block">для экспертов, онлайн-проектов и Telegram-бизнеса.</span>
            </p>

            <div className="mt-10 grid gap-6 border-t border-[#eee8de]/10 pt-8 sm:mt-12 sm:gap-7 sm:pt-10">
              {aboutPoints.map(({ icon: Icon, text }) => (
                <div key={text} className="grid grid-cols-[2.75rem_1fr] gap-4 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d97933]/65 bg-[#d97933]/[0.045] text-[#e5803d] sm:h-12 sm:w-12">
                    <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.35} />
                  </span>
                  <p className="max-w-[52rem] pt-1 text-[0.97rem] leading-[1.6] text-[#d4c9bc] sm:text-[1.08rem] sm:leading-[1.55]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {aboutMetrics.map(({ icon: Icon, text }) => (
            <article key={text} className="flex min-h-[7.75rem] items-center gap-5 rounded-[1.15rem] border border-[#d97933]/35 bg-[#0c0b0a]/72 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d97933]/65 hover:bg-[#15110e] hover:shadow-[0_14px_36px_rgba(0,0,0,0.28),0_0_25px_rgba(217,121,51,0.07)] sm:min-h-[9.5rem] sm:flex-col sm:items-start sm:gap-5 sm:p-6">
              <Icon aria-hidden="true" className="h-8 w-8 shrink-0 text-[#e5803d] sm:h-9 sm:w-9" strokeWidth={1.35} />
              <p className="max-w-[12rem] text-lg leading-[1.35] text-[#eee8de] sm:text-[1.35rem]">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 border-t border-[#eee8de]/15 pt-6 sm:mt-6 sm:grid-cols-[12rem_1fr] sm:items-start lg:mt-8 lg:grid-cols-[15rem_1fr] lg:pt-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d97933]">Что чаще всего собираю</p>
          <ul className="grid gap-2 text-sm leading-relaxed text-[#d5ccc0] sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {commonBuilds.map((item) => (
              <li key={item} className="flex items-center gap-2"><span className="text-[#d97933]">—</span>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
