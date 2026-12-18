import { motion } from 'framer-motion'
import { CheckCircle2, MinusCircle, Sparkles, XCircle } from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { SLIDE_SPRING, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion'

type CellTone = 'good' | 'partial' | 'bad'

interface ComparisonRow {
  criterion: string
  photomath: { label: string; tone: CellTone }
  chatbot: { label: string; tone: CellTone }
  traditional: { label: string; tone: CellTone }
  zerek: { label: string }
}

const ROWS: ComparisonRow[] = [
  {
    criterion: 'Қазақша интерфейс',
    photomath: { label: 'Жоқ / шектеулі', tone: 'bad' },
    chatbot: { label: 'Ішінара', tone: 'partial' },
    traditional: { label: 'Сирек', tone: 'bad' },
    zerek: { label: 'Толық' },
  },
  {
    criterion: 'Қадамдап талдау',
    photomath: { label: 'Иә', tone: 'good' },
    chatbot: { label: 'Иә', tone: 'good' },
    traditional: { label: 'Шаблон бойынша', tone: 'partial' },
    zerek: { label: 'Иә' },
  },
  {
    criterion: 'Қатенің түрін анықтау',
    photomath: { label: 'Жоқ', tone: 'bad' },
    chatbot: { label: 'Тұрақсыз', tone: 'partial' },
    traditional: { label: 'Жоқ', tone: 'bad' },
    zerek: { label: 'Иә (Ньюман, Радатц)' },
  },
  {
    criterion: 'Сократтық сұрақ',
    photomath: { label: 'Жоқ', tone: 'bad' },
    chatbot: { label: 'Сұрағанда ғана', tone: 'partial' },
    traditional: { label: 'Жоқ', tone: 'bad' },
    zerek: { label: 'Негізгі әдіс' },
  },
  {
    criterion: 'Мұғалім панелі',
    photomath: { label: 'Жоқ', tone: 'bad' },
    chatbot: { label: 'Жоқ', tone: 'bad' },
    traditional: { label: 'Шектеулі', tone: 'partial' },
    zerek: { label: 'Қателер аналитикасы' },
  },
]

function ToneCell({ label, tone }: { label: string; tone: CellTone }) {
  if (tone === 'good') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-emerald-200/95">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
        <span>{label}</span>
      </span>
    )
  }
  if (tone === 'partial') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-amber-100/90">
        <MinusCircle className="h-4 w-4 shrink-0 text-amber-300" />
        <span>{label}</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-rose-200/80">
      <XCircle className="h-4 w-4 shrink-0 text-rose-300/85" />
      <span>{label}</span>
    </span>
  )
}

export function Slide05ComparisonTable() {
  return (
    <section
      aria-label="05 / 15 — Ұқсас жүйелерге шолу"
      className="mx-auto flex h-full w-full max-w-[1260px] flex-col justify-center gap-4 px-5 sm:px-8"
    >
      {/* Header Row (Full-width, no mascot so table breathes cleanly) */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-wrap items-end justify-between gap-3 px-1"
      >
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[34px]">
            <AnimatedText
              mode="gradient"
              text="Ұқсас жүйелерге шолу"
              delay={0.35}
            />
          </h1>
          <AnimatedText
            as="p"
            mode="blur"
            text="Қолданыстағы математикалық құралдар мен Zerek AI мүмкіндіктерін салыстыру"
            delay={0.75}
            stagger={0.035}
            className="mt-1 text-[14px] text-violet-100/82"
          />
        </div>

        <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-violet-100">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>«Біз жауап бермейміз — үйретеміз!»</span>
        </span>
      </motion.div>

      {/* Full-Width Glass Comparison Matrix */}
      <InteractiveBentoCard maxTilt={1.8} className="p-3 sm:p-5">
        <div className="relative z-10 overflow-x-auto">
          <table className="w-full min-w-[680px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr className="text-[12px] font-bold uppercase tracking-wider text-violet-200/85">
                <th className="px-4 py-2.5">Критерий</th>
                <th className="px-4 py-2.5">Photomath</th>
                <th className="px-4 py-2.5">ЖИ чат-бот</th>
                <th className="px-4 py-2.5">Дәстүрлі бағдарлама</th>
                <th className="rounded-t-2xl bg-violet-400/25 px-4 py-2.5 text-white ring-1 ring-inset ring-violet-200/40">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                    <span>Zerek AI</span>
                  </span>
                </th>
              </tr>
            </thead>

            <motion.tbody
              variants={STAGGER_CONTAINER}
              initial="hidden"
              animate="visible"
            >
              {ROWS.map((row, idx) => (
                <motion.tr
                  key={row.criterion}
                  variants={STAGGER_ITEM}
                  className="group transition-colors"
                >
                  <td className="rounded-l-2xl bg-white/[0.06] px-4 py-3.5 font-display text-[14.5px] font-bold text-white transition-colors group-hover:bg-white/[0.11]">
                    {row.criterion}
                  </td>
                  <td className="bg-white/[0.04] px-4 py-3.5 transition-colors group-hover:bg-white/[0.09]">
                    <ToneCell
                      label={row.photomath.label}
                      tone={row.photomath.tone}
                    />
                  </td>
                  <td className="bg-white/[0.04] px-4 py-3.5 transition-colors group-hover:bg-white/[0.09]">
                    <ToneCell
                      label={row.chatbot.label}
                      tone={row.chatbot.tone}
                    />
                  </td>
                  <td className="bg-white/[0.04] px-4 py-3.5 transition-colors group-hover:bg-white/[0.09]">
                    <ToneCell
                      label={row.traditional.label}
                      tone={row.traditional.tone}
                    />
                  </td>
                  <td
                    className={`bg-violet-500/24 px-4 py-3.5 font-semibold text-white ring-1 ring-inset ring-violet-200/30 transition-colors group-hover:bg-violet-500/32 ${
                      idx === ROWS.length - 1 ? 'rounded-br-2xl rounded-tr-xl' : 'rounded-r-2xl'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-[14px] font-bold text-emerald-200">
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
                      <span className="text-white">{row.zerek.label}</span>
                    </span>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </InteractiveBentoCard>

      {/* Bottom Summary Takeaway */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SLIDE_SPRING, delay: 0.45 }}
      >
        <div className="bento-clay-panel bento-clay-highlight flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-violet-400/30 text-amber-200 ring-1 ring-white/25">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <p className="text-[14.5px] font-semibold leading-snug text-white sm:text-[15.5px]">
              <strong className="text-violet-200">Түйін:</strong> Zerek AI
              математикалық тексеруді, қатені жіктеуді және бағыттаушы сұрақты
              бір жүйеге біріктіреді.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
