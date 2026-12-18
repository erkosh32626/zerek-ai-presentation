import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, BookMarked, BrainCircuit, Layers } from 'lucide-react'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

const NEWMAN_STEPS = [
  '1. Оқу',
  '2. Түсіну',
  '3. Түрлендіру',
  '4. Есептеу',
  '5. Жауапты рәсімдеу',
]

const RADATZ_ERRORS = [
  'Тілдік қиындықтар',
  'Көрнекі-кеңістіктік ақпаратты өңдеу қиындықтары',
  'Алғышарт дағдыларды жеткіліксіз меңгеру',
  'Қате ассоциация немесе ойлаудың қатаңдығы',
  'Орынсыз ережелер мен стратегияларды қолдану',
]

const THEORY_ITEMS: ExpandableCardItem[] = [
  {
    id: 'newman',
    badge: '1977 • 5 саты',
    title: 'Ньюманның 5 сатысы (1977)',
    icon: <Layers className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <div className="mt-2 flex flex-wrap gap-1.5">
        {NEWMAN_STEPS.map((step, i) => (
          <span
            key={step}
            className="bento-inner-pill inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[12px] font-semibold text-white/95"
          >
            <span>{step}</span>
            {i < NEWMAN_STEPS.length - 1 && (
              <span className="text-violet-300/80" aria-hidden="true">
                →
              </span>
            )}
          </span>
        ))}
      </div>
    ),
    expandedContent: (
      <>
        <p className="text-[15.5px] font-medium text-white">
          Ньюман әдістемесі оқушының есепті шешу кезінде нақты қай сатыда
          тоқтағанын немесе қателескенін жүйелі түрде анықтауға мүмкіндік
          береді:
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {NEWMAN_STEPS.map((step) => (
            <div
              key={step}
              className="bento-inner-pill flex items-center justify-center rounded-2xl px-3 py-3 text-center text-[13px] font-bold text-white"
            >
              {step}
            </div>
          ))}
        </div>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          <span className="font-bold text-violet-200">
            Толық библиографиялық дереккөз:{' '}
          </span>
          Newman, M. A. (1977). An analysis of sixth-grade pupils&apos; errors
          on written mathematical tasks.{' '}
          <em>Victorian Institute for Educational Research Bulletin</em>, 39,
          31–43.
        </div>
      </>
    ),
  },
  {
    id: 'radatz',
    badge: '1979 • 5 санат',
    title: 'Радатцтың 5 қате түрі (1979)',
    icon: <BrainCircuit className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <ol className="mt-1 space-y-1 text-[12.5px] leading-snug text-violet-100/90">
        {RADATZ_ERRORS.map((err, i) => (
          <li key={err}>
            <span className="font-bold text-violet-200">{i + 1})</span> {err}
          </li>
        ))}
      </ol>
    ),
    expandedContent: (
      <>
        <ol className="space-y-2">
          {RADATZ_ERRORS.map((err, i) => (
            <li
              key={err}
              className="bento-inner-pill flex items-start gap-3 rounded-2xl px-4 py-2.5 text-[14.5px] font-medium text-white"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/35 text-[12px] font-bold text-white">
                {i + 1}
              </span>
              <span>{err}</span>
            </li>
          ))}
        </ol>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          <span className="font-bold text-violet-200">
            Толық библиографиялық дереккөз:{' '}
          </span>
          Radatz, H. (1979). Error analysis in mathematics education.{' '}
          <em>Journal for Research in Mathematics Education</em>, 10(3),
          163–172.
        </div>
      </>
    ),
  },
  {
    id: 'example',
    badge: 'Визуалды мысал',
    title: '(a + b)² = a² + b² — Қатені талдау',
    accent: 'amber',
    icon: <AlertTriangle className="h-3.5 w-3.5 text-amber-200" />,
    summary: (
      <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-rose-300/35 bg-rose-500/18 px-3.5 py-1.5 font-display text-[17px] font-extrabold tracking-wide text-white">
          <span>(a + b)² = a² + b²</span>
        </div>
        <p className="text-[13px] leading-snug text-violet-50/90 sm:max-w-[66%]">
          Орынсыз ереже қолдану / Қате ассоциация: көбейтудің үлестірімділік
          заңын дәрежеге қате көшіру (ортаңғы 2ab мүшесі түсіп қалған).
        </p>
      </div>
    ),
    expandedContent: (
      <>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-rose-300/40 bg-rose-500/18 p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-rose-200">
              Оқушы жіберген қате
            </div>
            <div className="font-display text-2xl font-extrabold text-white">
              (a + b)² = a² + b²
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-300/40 bg-emerald-500/18 p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
              Түсіп қалған мүше
            </div>
            <div className="font-display text-2xl font-extrabold text-white">
              + 2ab
            </div>
          </div>
        </div>
        <p className="text-[15.5px] font-medium text-white">
          <strong>Диагноз:</strong> Орынсыз ереже қолдану / Қате ассоциация —
          көбейтудің үлестірімділік заңын дәрежеге қате көшіру (ортаңғы 2ab
          мүшесі түсіп қалған).
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          <span className="inline-flex items-center gap-1.5 font-bold text-violet-200">
            <BookMarked className="h-4 w-4" />
            <span>Сократтық бағыттаушы сұрақ мысалы: </span>
          </span>
          «(a + b)² өрнегін (a + b)(a + b) көбейтіндісі түрінде жазып, әр мүшені
          кезекпен көбейтіп көрші — a² мен b²-тан басқа тағы қандай қосылғыш
          пайда болады?»
        </div>
      </>
    ),
  },
]

export function Slide04Theory() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="04 / 09 — Ғылыми негіз"
      className="mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (think) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-4"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: 2 Large Theory Cards + Bottom Visual Example Card */}
      <div className="flex h-full max-h-[630px] flex-col justify-center lg:col-span-8">
        <ExpandableBentoStage
          slideId="slide-04"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={THEORY_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
<AnimatedText mode="reveal" text="Педагогикалық-ғылыми негіз" delay={0.45} />
</h1></motion.div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <ExpandableBentoTile
              slideId="slide-04"
              item={THEORY_ITEMS[0]}
              isExpanded={expandedId === THEORY_ITEMS[0].id}
              onExpand={setExpandedId}
              className="min-h-[210px]"
            />
            <ExpandableBentoTile
              slideId="slide-04"
              item={THEORY_ITEMS[1]}
              isExpanded={expandedId === THEORY_ITEMS[1].id}
              onExpand={setExpandedId}
              className="min-h-[210px]"
            />
          </div>

          {/* Bottom Visual Math Error Example */}
          <div className="mt-3.5">
            <ExpandableBentoTile
              slideId="slide-04"
              item={THEORY_ITEMS[2]}
              isExpanded={expandedId === THEORY_ITEMS[2].id}
              onExpand={setExpandedId}
              className="w-full"
            />
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
