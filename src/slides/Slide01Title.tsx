import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Users } from 'lucide-react'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion'

interface Slide01TitleProps {
  onStart: () => void
}

const AUTHORS = [
  { name: 'Асқар Еркебұлан', initials: 'АЕ' },
  { name: 'Арыстақова Көркем', initials: 'АК' },
  { name: 'Аманжолқызы Айкөркем', initials: 'АА' },
  { name: 'Армат Бекзат', initials: 'АБ' },
]

export function Slide01Title({ onStart }: Slide01TitleProps) {
  return (
    <section
      aria-label="01 / 15 — Титул"
      className="mx-auto grid h-full w-full max-w-[1220px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10"
    >
      {/* Left Column: Zerek Mascot + iMessage Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, x: -26, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-5"
      >
        <MascotSlot size="lg" />
      </motion.div>

      {/* Right Column: Interactive 3D-Tilt & Spotlight Satin Bento Card */}
      <motion.div
        initial={{ opacity: 0, x: 28, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ ...SLIDE_SPRING, delay: 0.05 }}
        className="lg:col-span-7"
      >
        <InteractiveBentoCard maxTilt={3.5} className="p-7 sm:p-9 lg:p-11">
          {/* Subtle top-right satin sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-300/15 blur-3xl"
          />

          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col gap-6"
          >
            {/* Tags: Абай атындағы ҚазҰПУ • МФК-241 */}
            <motion.div
              variants={STAGGER_ITEM}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold text-white/95">
                <GraduationCap className="h-4 w-4 text-violet-200" />
                <span>Абай атындағы ҚазҰПУ</span>
              </span>
              <span className="text-white/40 font-semibold" aria-hidden="true">
                •
              </span>
              <span className="bento-inner-pill inline-flex items-center rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-wide text-violet-100">
                МФК-241
              </span>
            </motion.div>

            {/* Title & Subtitle */}
            <motion.div variants={STAGGER_ITEM} className="space-y-3.5">
              <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[66px] lg:leading-[1.04] drop-shadow-[0_6px_18px_rgba(14,8,44,0.35)]">
                <AnimatedText mode="gradient" text="Zerek AI" delay={0.5} stagger={0.08} />
              </h1>
              <AnimatedText as="p" mode="words" delay={0.9} stagger={0.045} className="max-w-[540px] text-[17px] leading-relaxed font-medium text-violet-100/90 sm:text-[19px]" text="Оқушылардың математикалық қателерін қадамдап талдайтын жасанды интеллект құралы" />
            </motion.div>

            {/* Soft divider */}
            <motion.div
              variants={STAGGER_ITEM}
              className="h-px w-full bg-gradient-to-r from-white/25 via-white/12 to-transparent"
            />

            {/* Authors Block */}
            <motion.div variants={STAGGER_ITEM} className="space-y-3">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-violet-200/85">
                <Users className="h-3.5 w-3.5" />
                <span>Жоба авторлары</span>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AUTHORS.map((author) => (
                  <li
                    key={author.name}
                    className="bento-inner-pill flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[14.5px] font-semibold text-white/95"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-400/30 text-[11px] font-bold tracking-tight text-white ring-1 ring-white/25">
                      {author.initials}
                    </span>
                    <span className="truncate">{author.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTA Row */}
            <motion.div
              variants={STAGGER_ITEM}
              className="flex flex-wrap items-center justify-between gap-4 pt-2"
            >
              <motion.button
                id="slide1-start-button"
                type="button"
                onClick={onStart}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97, y: 0 }}
                className="clay-cta-button group inline-flex cursor-pointer items-center gap-3 rounded-full px-8 py-4 font-display text-[17px] font-bold tracking-tight text-white"
              >
                <span>Бастау</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <span className="hidden sm:inline-flex items-center gap-2 text-[13px] font-medium text-violet-100/85">
                <kbd className="rounded-lg border border-white/25 bg-white/15 px-2 py-0.5 text-[12px] font-semibold text-white">
                  ←
                </kbd>
                <kbd className="rounded-lg border border-white/25 bg-white/15 px-2 py-0.5 text-[12px] font-semibold text-white">
                  →
                </kbd>
                <span>пернелерімен басқару</span>
              </span>
            </motion.div>
          </motion.div>
        </InteractiveBentoCard>
      </motion.div>
    </section>
  )
}
