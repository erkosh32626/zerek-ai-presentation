import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, FileSearch, MessageCircleQuestion, Tags } from 'lucide-react'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { CINEMATIC_EASE, SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

const PIPELINE_STEPS: ExpandableCardItem[] = [
  {
    id: 'step-1',
    badge: '1-қадам',
    title: 'Есепті оқу және қадамдарға бөлу',
    icon: <FileSearch className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>Оқушы шешімін жол-жолмен талдауға дайындау.</p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Оқушы шешімін жол-жолмен талдауға дайындау.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Қолданылатын тәсіл
            </div>
            <p className="text-[14px] text-violet-50/90">
              Формуланы тану модулі және өрнек құрылымын талдау арқылы оқушының
              әр жолын жеке алгебралық қадамдарға бөлу.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Техникалық іске асыру
            </div>
            <p className="text-[14px] text-violet-50/90">
              Оқушы енгізген шешім жол-жолмен бөлініп, алгебралық өрнектер
              өрнек құрылымын талдау арқылы бірыңғай форматқа келтіріледі.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'step-2',
    badge: '2-қадам',
    title: 'Математикалық тексеру модулі',
    icon: <Cpu className="h-3.5 w-3.5 text-violet-200" />,
    accent: 'highlight',
    summary: (
      <p>
        Әр қадамның формулалық дәлдігін тексеріп, бастапқы негізгі қате мен
        оның салдарын ажырату.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Әр қадамның формулалық дәлдігін тексеріп, бастапқы негізгі қате мен
          оның салдарын ажырату.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Артықшылығы
            </div>
            <p className="text-[14px] text-violet-50/90">
              Жай тілдік модельге қарағанда математикалық тексеру модулі
              өрнектердің теңбе-теңдігін символдық деңгейде дәл салыстырады.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Іске асыру механизмі
            </div>
            <p className="text-[14px] text-violet-50/90">
              Браузерде тікелей жұмыс істейтін офлайн символдық-ережелік
              қозғалтқыш көршілес қадамдардың эквиваленттігін тексеріп, бастапқы
              қате мен каскадты салдарды бөліп көрсетеді.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'step-3',
    badge: '3-қадам',
    title: 'Қате түрін анықтау',
    icon: <Tags className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>Ньюман және Радатц негізінде 5 санатқа жіктеу.</p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Ньюман және Радатц негізінде 5 санатқа жіктеу.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Жіктеу мақсаты
            </div>
            <p className="text-[14px] text-violet-50/90">
              Қатенің тек орнын ғана емес, педагогикалық себебін анықтап,
              мұғалімге түсінікті статистика қалыптастыру.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              5 негізгі санат
            </div>
            <p className="text-[14px] text-violet-50/90">
              1) Тұжырымдамалық; 2) Процедуралық; 3) Есептеу / таңбалық; 4)
              Түрлендіру; 5) Шартты оқу және мүмкін мәндер жиыны.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'step-4',
    badge: '4-қадам',
    title: 'Сократтық кері байланыс',
    icon: <MessageCircleQuestion className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>
        Дайын жауап орнына ойландыратын сұрақ және шағын бекіту жаттығуын беру.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Дайын жауап орнына ойландыратын сұрақ және шағын бекіту жаттығуын
          беру.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Тілдік модель / ЖИ көмекші рөлі
            </div>
            <p className="text-[14px] text-violet-50/90">
              Математикалық тексеру модулі анықтаған қате негізінде Gemini
              модулі арқылы қазақ тілінде сыпайы әрі нақты бағыттаушы сұрақ
              құрастырылады.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Диалог және бекіту мысалы
            </div>
            <p className="text-[14px] text-violet-50/90">
              Сұрақ: «(a + b)² өрнегін (a + b)(a + b) түрінде ашқанда ортаңғы
              қосылғыш неге тең?» • Бекіту: ұқсас (x + 3)² өрнегін дербес ашу.
            </p>
          </div>
        </div>
      </>
    ),
  },
]

export function Slide05Pipeline() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="07 / 15 — Жұмыс процесі"
      className="mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (point) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-4"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: 4 Expandable Pipeline Steps */}
      <div className="flex h-full max-h-[620px] flex-col justify-center lg:col-span-8">
        <ExpandableBentoStage
          slideId="slide-05"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={PIPELINE_STEPS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3.5 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
<AnimatedText mode="blur" text="4 сатылы жұмыс процесі" delay={0.45} />
</h1>
            <AnimatedText as="p" mode="blur" text="Есепті қабылдаудан бастап Сократтық кері байланысқа дейінгі тізбек" delay={0.9} stagger={0.04} className="mt-0.5 text-[13.5px] text-violet-100/80" />
          </motion.div>

          {/* Timeline rail */}
          <div aria-hidden="true" className="relative mb-3 flex items-center justify-between px-5">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 1.1, ease: CINEMATIC_EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="absolute right-8 left-8 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-violet-300/80 via-fuchsia-300/70 to-violet-300/80 shadow-[0_0_10px_rgba(196,181,253,0.7)]"
            />
            {[1, 2, 3, 4].map((n) => (
              <motion.span
                key={n}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.8 + n * 0.18 }}
                className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-violet-500 text-[12px] font-bold text-white ring-4 ring-violet-300/25 shadow-[0_0_16px_rgba(139,92,246,0.8)]"
              >
                {n}
              </motion.span>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PIPELINE_STEPS.map((item) => (
              <ExpandableBentoTile
                key={item.id}
                slideId="slide-05"
                item={item}
                isExpanded={expandedId === item.id}
                onExpand={setExpandedId}
                className="min-h-[188px]"
              />
            ))}
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
