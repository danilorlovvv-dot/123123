import { ArrowUpRight, MessageCircleMore } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contacts" className="relative isolate overflow-hidden border-t border-[#100f0d]/35 bg-[#c96133] px-5 py-20 text-[#100f0d] sm:px-8 sm:py-28 lg:px-12 xl:px-[5.5vw] xl:py-24">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div className="pointer-events-none absolute -bottom-60 right-[-8rem] h-[35rem] w-[35rem] rounded-full bg-[#f4a164]/30 blur-[8rem]" />

      <div className="relative mx-auto grid max-w-none gap-12 rounded-[1.35rem] border border-[#100f0d]/65 bg-[#0d0c0a] p-6 text-[#eee8de] shadow-[0_28px_72px_rgba(44,17,4,0.32)] sm:p-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16 lg:p-14 xl:p-16">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5803d]">Контакты</p>
          <h2 className="display-font mt-7 max-w-[39rem] text-[3.3rem] leading-[0.84] tracking-[-0.035em] text-[#f2ebe0] sm:text-7xl lg:text-[4.8rem] xl:text-[5.2rem]">
            <span className="block">Есть задача —</span>
            <span className="block">разберём её</span>
            <span className="block">и соберём решение.</span>
          </h2>
          <p className="mt-9 max-w-[31rem] text-[1rem] leading-[1.62] text-[#cfc3b5] sm:text-[1.08rem]">
            Если вам нужен AI-бот, Web App, сайт или понятный сценарий под Telegram — напишите мне. Посмотрю на задачу, подскажу формат и предложу следующий шаг.
          </p>
        </div>

        <div className="flex flex-col justify-center border-t border-[#eee8de]/15 pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <a href="https://t.me/orlovdan1" target="_blank" rel="noreferrer" className="group inline-flex min-h-[4.55rem] items-center justify-between gap-5 rounded-xl border border-[#eee8de]/35 bg-[#050504] px-5 py-3 text-[0.95rem] font-bold text-[#f2ebe0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5803d] hover:bg-[#17120e] hover:shadow-[0_14px_32px_rgba(0,0,0,0.36)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2ebe0] sm:px-6 sm:text-base">
            Написать в Telegram @orlovdan1
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e5803d] text-[#100f0d] transition-transform group-hover:translate-x-0.5">
              <ArrowUpRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.65} />
            </span>
          </a>

          <div className="mt-5 border-y border-[#eee8de]/15">
            <a href="#cases" className="flex items-center justify-between gap-4 border-b border-[#eee8de]/15 py-4 text-sm font-semibold text-[#eee8de] transition-colors hover:text-[#e5803d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2ebe0]">
              Посмотреть кейсы
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.55} />
            </a>
            <a href="https://t.me/dan_orlov1" target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-4 text-sm font-semibold text-[#eee8de] transition-colors hover:text-[#e5803d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2ebe0]">
              Канал с процессом разработки @dan_orlov1
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.55} />
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4 text-[#cfc3b5]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-[#e5803d]/65 bg-[#e5803d]/[0.06] text-[#e5803d]">
              <MessageCircleMore aria-hidden="true" className="h-5 w-5" strokeWidth={1.4} />
            </span>
            <p className="text-sm leading-[1.5]">Обычно отвечаю лично.<br />Можно написать даже если задача пока сырая.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
