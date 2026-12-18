import { motion } from 'framer-motion'
import {
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Scale,
  ShieldAlert,
  Users,
} from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { CINEMATIC_EASE, SLIDE_SPRING } from '../lib/motion'

const METHODOLOGY_ITEMS = [
  {
    icon: FlaskConical,
    label: 'Техникалық сынақ',
    text: '50 кейс, 92% (46/50) және 78% (39/50)',
  },
  {
    icon: Users,
    label: 'Пилоттық сынақ',
    text: '20 қатысушы, 90% және 85%, ~1,8 с',
  },
  {
    icon: ClipboardCheck,
    label: 'Бағалау критерийі',
    text: 'Жүйе анықтаған бастапқы қате қадамы мен санатының алгебралық эталонмен және Ньюман–Радатц жіктемесімен сәйкестігі (ішкі тексеріс).',
  },
  {
    icon: CheckCircle2,
    label: 'Қатысушылар құрамы',
    text: '«Zerek AI» ашық веб-прототипін онлайн экспресс-сынақтан өткізген ерікті пилоттық топ (n = 20).',
  },
]

const LIMITATIONS = [
  {
    title: 'Шағын таңдама',
    detail: '20 қатысушы және 50 есептік кейс — бастапқы пилоттық ауқым.',
  },
  {
    title: 'Тек алгебра бөлімі',
    detail: 'Қазіргі нұсқада 8–10-сынып алгебрасы қамтылған, геометрия әлі жоқ.',
  },
  {
    title: 'Пайдаланушы пікірі субъективті',
    detail: '90% және 85% көрсеткіштері сауалнамадағы қатысушылардың өз бағалауына негізделген.',
  },
  {
    title: 'Ұзақ мерзімді мектеп тәжірибесі',
    detail: 'Нақты сыныпта бірнеше апталық немесе оқу жылдық эксперимент келесі кезеңге жоспарланған.',
  },
]

export function Slide14Methodology() {
  return (
    <section
      aria-label="14 / 15 — Әдістеме және шектеулер"
      className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center gap-5 px-5 sm:px-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-wrap items-end justify-between gap-3 px-1"
      >
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[34px]">
            <AnimatedText
              mode="words"
              text="Әдістеме және шектеулер"
              delay={0.35}
            />
          </h1>
          <AnimatedText
            as="p"
            mode="blur"
            text="Ғылыми адалдық қағидаты: деректерді тексеру тәсілі мен зерттеудің нақты шекарасы"
            delay={0.75}
            stagger={0.035}
            className="mt-1 text-[14px] text-violet-100/82"
          />
        </div>

        <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-violet-100">
          <Scale className="h-3.5 w-3.5 text-emerald-300" />
          <span>«Шындықты ашық айтайық!»</span>
        </span>
      </motion.div>

      {/* Dual Column Academic Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left: Methodology */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: CINEMATIC_EASE }}
        >
          <InteractiveBentoCard
            maxTilt={2.2}
            className="bento-clay-emerald h-full p-5 sm:p-6"
          >
            <div className="relative z-10 flex h-full flex-col gap-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-300/40">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Әдістеме
                </h2>
              </div>

              <div className="space-y-2.5">
                {METHODOLOGY_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.48 + idx * 0.1,
                        ease: CINEMATIC_EASE,
                      }}
                      className="bento-inner-pill flex items-start gap-3 rounded-2xl p-3.5"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[12px] font-bold uppercase tracking-wider text-emerald-200">
                          {item.label}
                        </div>
                        <p className="mt-0.5 text-[13.5px] leading-snug text-white/95">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* Right: Limitations */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: CINEMATIC_EASE }}
        >
          <InteractiveBentoCard
            maxTilt={2.2}
            className="bento-clay-amber h-full p-5 sm:p-6"
          >
            <div className="relative z-10 flex h-full flex-col gap-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-400/25 text-amber-200 ring-1 ring-amber-300/40">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Шектеулер
                </h2>
              </div>

              <div className="space-y-2.5">
                {LIMITATIONS.map((lim, idx) => (
                  <motion.div
                    key={lim.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.55 + idx * 0.1,
                      ease: CINEMATIC_EASE,
                    }}
                    className="bento-inner-pill flex items-start gap-3 rounded-2xl p-3.5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400/25 text-[12px] font-bold text-amber-100 ring-1 ring-amber-300/35">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-display text-[14.5px] font-bold text-white">
                        {lim.title}
                      </div>
                      <p className="mt-0.5 text-[13px] leading-snug text-violet-100/85">
                        {lim.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>
      </div>
    </section>
  )
}
