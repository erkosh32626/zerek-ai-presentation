import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  MessageCircleQuestion,
  PenLine,
  SearchCheck,
  Sparkles,
} from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { CINEMATIC_EASE, SLIDE_SPRING } from '../lib/motion'

export function Slide10Walkthrough() {
  const [focusStep, setFocusStep] = useState<number | null>(null)

  const isHighlighted = (step: number) => focusStep === null || focusStep === step

  return (
    <section
      aria-label="10 / 15 — Нақты мысал"
      className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center gap-4 px-5 sm:px-8"
    >
      {/* Header + Problem Formula Pill */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-wrap items-center justify-between gap-3 px-1"
      >
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[34px]">
            <AnimatedText mode="gradient" text="Нақты мысал" delay={0.35} />
          </h1>
          <AnimatedText
            as="p"
            mode="blur"
            text="Қатені табудан оқушының өз бетінше түзетуіне дейінгі тірі сценарий"
            delay={0.75}
            stagger={0.035}
            className="mt-0.5 text-[14px] text-violet-100/82"
          />
        </div>

        {/* Interactive Step Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFocusStep(null)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-semibold transition-all ${
              focusStep === null
                ? 'border-violet-200/70 bg-violet-400/35 text-white'
                : 'border-white/15 bg-white/8 text-violet-100/80 hover:bg-white/15'
            }`}
          >
            Барлығы
          </button>
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setFocusStep(focusStep === num ? null : num)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-semibold transition-all ${
                focusStep === num
                  ? 'border-violet-200/70 bg-violet-400/35 text-white'
                  : 'border-white/15 bg-white/8 text-violet-100/80 hover:bg-white/15'
              }`}
            >
              {num}-қадам
            </button>
          ))}
        </div>
      </motion.div>

      {/* Main Problem Prompt Banner */}
      <InteractiveBentoCard maxTilt={1.5} className="px-6 py-4">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-400/25 text-violet-100 ring-1 ring-white/25">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
                Берілген есеп
              </div>
              <div className="font-display text-xl font-extrabold text-white sm:text-2xl">
                (x + 3)² өрнегін ашыңыз
              </div>
            </div>
          </div>

          <span className="bento-inner-pill rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-violet-100">
            «Қатені бірге іздейік!»
          </span>
        </div>
      </InteractiveBentoCard>

      {/* 4-Stage Interactive Diagnostic Walkthrough Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Step 1: Student's Attempt */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: isHighlighted(1) ? 1 : 0.35,
            y: 0,
            scale: focusStep === 1 ? 1.02 : 1,
          }}
          transition={{ duration: 0.55, delay: 0.35, ease: CINEMATIC_EASE }}
          onClick={() => setFocusStep(focusStep === 1 ? null : 1)}
          className="cursor-pointer"
        >
          <InteractiveBentoCard maxTilt={3} className="h-full p-5">
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold text-amber-200">
                  <PenLine className="h-3.5 w-3.5" />
                  <span>1 • Оқушының шешімі</span>
                </span>
                <span className="rounded-full bg-rose-500/25 px-2.5 py-0.5 text-[11px] font-bold text-rose-200 ring-1 ring-rose-300/35">
                  Қате бар
                </span>
              </div>

              <div className="rounded-2xl border border-rose-300/35 bg-rose-500/15 px-5 py-4 text-center font-display text-2xl font-extrabold tracking-wide text-white sm:text-[28px]">
                (x + 3)² = x² + 9
              </div>

              <p className="text-[13px] text-violet-100/80">
                Оқушы дәрежені жақша ішіндегі әр қосылғышқа бөлек қолданып
                жіберген.
              </p>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* Step 2: Zerek Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: isHighlighted(2) ? 1 : 0.35,
            y: 0,
            scale: focusStep === 2 ? 1.02 : 1,
          }}
          transition={{ duration: 0.55, delay: 0.5, ease: CINEMATIC_EASE }}
          onClick={() => setFocusStep(focusStep === 2 ? null : 2)}
          className="cursor-pointer"
        >
          <InteractiveBentoCard
            maxTilt={3}
            className="bento-clay-amber h-full p-5"
          >
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold text-amber-200">
                  <SearchCheck className="h-3.5 w-3.5" />
                  <span>2 • Zerek талдауы</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-100 ring-1 ring-amber-300/35">
                  <AlertTriangle className="h-3 w-3" />
                  <span>Радатц, 5-түр</span>
                </span>
              </div>

              <p className="text-[15px] font-semibold leading-relaxed text-white">
                Қате <strong>1-қадамда</strong>. Түрі: орынсыз ереже қолдану
                (Радатц, 5-түр). Қос көбейтінді{' '}
                <span className="rounded-lg bg-amber-400/25 px-2 py-0.5 font-display font-extrabold text-amber-100">
                  2·x·3
                </span>{' '}
                түсіп қалған.
              </p>

              <div className="text-[12.5px] font-medium text-amber-100/80">
                Математикалық тексеру модулі бастапқы қатені дәл оқшаулады.
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* Step 3: Socratic Question */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: isHighlighted(3) ? 1 : 0.35,
            y: 0,
            scale: focusStep === 3 ? 1.02 : 1,
          }}
          transition={{ duration: 0.55, delay: 0.65, ease: CINEMATIC_EASE }}
          onClick={() => setFocusStep(focusStep === 3 ? null : 3)}
          className="cursor-pointer"
        >
          <InteractiveBentoCard
            maxTilt={3}
            className="bento-clay-highlight h-full p-5"
          >
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold text-violet-100">
                  <MessageCircleQuestion className="h-3.5 w-3.5" />
                  <span>3 • Зерек сұрағы</span>
                </span>
                <span className="text-[11.5px] font-semibold text-violet-200">
                  Дайын жауапсыз
                </span>
              </div>

              <blockquote className="rounded-2xl border border-white/20 bg-white/10 p-4 font-display text-[15.5px] font-bold leading-snug text-white">
                «(x + 3)² дегеніміз не? Оны (x + 3)·(x + 3) деп жазып, жақшаны
                ашып көр.»
              </blockquote>

              <div className="text-[12.5px] text-violet-100/85">
                Оқушыны өрнекті өз бетінше ашып тексеруге бағыттайды.
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* Step 4: Student Self-Correction + Teacher Analytics Sync */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: isHighlighted(4) ? 1 : 0.35,
            y: 0,
            scale: focusStep === 4 ? 1.02 : 1,
          }}
          transition={{ duration: 0.55, delay: 0.8, ease: CINEMATIC_EASE }}
          onClick={() => setFocusStep(focusStep === 4 ? null : 4)}
          className="cursor-pointer"
        >
          <InteractiveBentoCard
            maxTilt={3}
            className="bento-clay-emerald h-full p-5"
          >
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>4 • Оқушының түзетуі</span>
                </span>
                <span className="rounded-full bg-emerald-400/25 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100 ring-1 ring-emerald-300/40">
                  Дұрыс ✓
                </span>
              </div>

              <div className="rounded-2xl border border-emerald-300/40 bg-emerald-500/18 px-4 py-3.5 text-center font-display text-lg font-extrabold tracking-wide text-white sm:text-xl">
                x² + 3x + 3x + 9 = x² + 6x + 9
              </div>

              <div className="flex items-center gap-2 text-[13px] font-semibold text-emerald-200">
                <BarChart3 className="h-4 w-4 shrink-0" />
                <span>Қате түрі мұғалім панеліне жазылды</span>
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>
      </div>
    </section>
  )
}
