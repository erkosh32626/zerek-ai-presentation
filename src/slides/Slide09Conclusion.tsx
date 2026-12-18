import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Compass,
  GraduationCap,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { CINEMATIC_EASE, SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

interface Slide09ConclusionProps {
  onRestart: () => void
}

const CONCLUSION_ITEMS: ExpandableCardItem[] = [
  {
    id: 'achievements',
    badge: 'Бүгінгі нәтиже',
    title: 'Қазіргі жетістік',
    accent: 'highlight',
    icon: <Sparkles className="h-3.5 w-3.5 text-amber-200" />,
    summary: (
      <p className="text-[14.5px] leading-relaxed text-white/95">
        Браузерде жұмыс істейтін дайын прототип, қазақ тіліндегі Сократтық
        диалог және мұғалімге арналған қателер статистикасы.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          Браузерде жұмыс істейтін дайын прототип, қазақ тіліндегі Сократтық
          диалог және мұғалімге арналған қателер статистикасы.
        </p>
        <ul className="space-y-2.5">
          {[
            'Браузерде бірден ашылатын жұмыс істейтін прототип',
            'Қазақ тіліндегі Сократтық бағыттаушы диалог',
            'Мұғалімге арналған сыныптық қателер статистикасы',
          ].map((item) => (
            <li
              key={item}
              className="bento-inner-pill flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[14.5px] font-medium text-white"
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px] text-violet-50/90">
          Жұмыс істейтін веб-прототип сілтемесі:{' '}
          <a
            href="https://eseptaldau-ai.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="font-semibold text-violet-200 underline decoration-violet-300/60 underline-offset-2 hover:text-white"
          >
            https://eseptaldau-ai.vercel.app/
          </a>
        </div>
      </>
    ),
  },
  {
    id: 'roadmap',
    badge: 'Келесі кезеңдер',
    title: 'Шектеулер және Даму жоспары',
    icon: <Compass className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="text-[14.5px] leading-relaxed">
        Бұл — алғашқы пилоттық нұсқа (тек алгебра бөлімі, 20 қатысушы). Алдағы
        мектеп тәжірибесінде кең ауқымды педагогикалық эксперимент өткізу,
        қолжазбаны фотодан оқу және геометрия есептерін қосу жоспарланған.
      </p>
    ),
    expandedContent: (
      <>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-amber-200">
              Қазіргі шектеулер
            </div>
            <p className="text-[14.5px] text-violet-50/90">
              Бұл — алғашқы пилоттық нұсқа: әзірге тек алгебра бөлімі қамтылған
              және пилоттық сынақ 20 қатысушымен өткізілді.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
              Даму жоспары
            </div>
            <ul className="space-y-1.5 text-[14px] text-white/95">
              <li>• Кең ауқымды педагогикалық эксперимент өткізу</li>
              <li>• Формуланы тану модулі арқылы қолжазбаны фотодан оқу</li>
              <li>• Геометрия есептерін қосу</li>
            </ul>
          </div>
        </div>
        <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px] text-violet-50/90">
          Келесі кезең бағыты: жалпы білім беретін мектептерде бір оқу жылын
          қамтитын ұзақ мерзімді бақылау жүргізу, қазақша қолжазба формулаларды
          тану модулін жетілдіру және геометрия есептерін енгізу.
        </div>
      </>
    ),
  },
]

export function Slide09Conclusion({ onRestart }: Slide09ConclusionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="09 / 09 — Қорытынды және Болашақ"
      className="relative mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Cinematic ending: slow spotlight + light rays */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.5, ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute left-[-6%] top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, rgba(196,181,253,0) 0deg, rgba(196,181,253,0.20) 40deg, rgba(196,181,253,0) 80deg, rgba(255,160,230,0.14) 160deg, rgba(196,181,253,0) 220deg, rgba(196,181,253,0.18) 300deg, rgba(196,181,253,0) 360deg)',
          filter: 'blur(26px)',
          animation: 'zerek-spin 28s linear infinite',
        }}
      />

      {/* Left: Zerek Mascot (wave) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-5"
      >
        <MascotSlot size="lg" />
      </motion.div>

      {/* Right: 2 Large Expandable Bento Blocks + Closing Bar */}
      <div className="flex h-full max-h-[620px] flex-col justify-center lg:col-span-7">
        <ExpandableBentoStage
          slideId="slide-09"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={CONCLUSION_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-4 px-1">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
<AnimatedText mode="gradient" text="Қорытынды және Болашақ" delay={0.45} />
</h1>
            <AnimatedText as="p" mode="blur" text="Толық ақпаратты ашу үшін блокты басыңыз" delay={0.9} stagger={0.04} className="mt-1 text-[14px] text-violet-100/80" />
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {CONCLUSION_ITEMS.map((item) => (
              <ExpandableBentoTile
                key={item.id}
                slideId="slide-09"
                item={item}
                isExpanded={expandedId === item.id}
                onExpand={setExpandedId}
                className="min-h-[170px]"
              />
            ))}
          </div>

          {/* Closing Footer Strip */}
          <motion.div
            variants={STAGGER_ITEM}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1"
          >
            <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-violet-100">
              <GraduationCap className="h-4 w-4 text-violet-200" />
              <span>Zerek AI • Абай атындағы ҚазҰПУ • МФК-241</span>
            </span>

            <motion.button
              id="slide9-restart-button"
              type="button"
              onClick={onRestart}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bento-inner-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-white/22"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Басынан бастау</span>
            </motion.button>
          </motion.div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
