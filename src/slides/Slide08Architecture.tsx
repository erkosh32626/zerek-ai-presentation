import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Camera,
  Cpu,
  Layers,
  MessageCircleQuestion,
  Sparkles,
  SplitSquareVertical,
  Tags,
} from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { CINEMATIC_EASE, SLIDE_SPRING } from '../lib/motion'

interface ArchNode {
  id: string
  step: string
  title: string
  short: string
  detail: string
  layer: 'input' | 'symbolic' | 'ai' | 'analytics'
  icon: typeof Camera
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'student',
    step: '01',
    title: 'Оқушы',
    short: 'Есеп мәтіні немесе дәптер фотосы',
    detail:
      'Оқушы шешімін мәтін түрінде енгізеді немесе дәптерінен суретке түсіріп жүктейді.',
    layer: 'input',
    icon: Camera,
  },
  {
    id: 'split',
    step: '02',
    title: 'Қадамдарға бөлу',
    short: 'Өрнек құрылымын талдау',
    detail:
      'Формуланы тану модулі мен өрнек құрылымын талдау арқылы әр жол жеке алгебралық қадамға бөлінеді.',
    layer: 'input',
    icon: SplitSquareVertical,
  },
  {
    id: 'verify',
    step: '03',
    title: 'Тексеру модулі',
    short: 'Математикалық дәлдік',
    detail:
      'Офлайн символдық-ережелік қозғалтқыш көршілес қадамдардың теңбе-теңдігін тексеріп, бастапқы қате мен салдарды ажыратады.',
    layer: 'symbolic',
    icon: Cpu,
  },
  {
    id: 'classify',
    step: '04',
    title: 'Қате түрін анықтау',
    short: 'Ньюман · Радатц',
    detail:
      'Анықталған ауытқу Ньюман (1977) және Радатц (1979) таксономиясы бойынша 5 санаттың біріне жіктеледі.',
    layer: 'ai',
    icon: Tags,
  },
  {
    id: 'socratic',
    step: '05',
    title: 'Сократтық сұрақ',
    short: 'Бағыттаушы диалог',
    detail:
      'Тілдік модель / ЖИ көмекші дайын жауап бермей, қазақ тілінде ойландыратын сұрақ пен шағын бекіту жаттығуын ұсынады.',
    layer: 'ai',
    icon: MessageCircleQuestion,
  },
  {
    id: 'teacher',
    step: '06',
    title: 'Мұғалім панелі',
    short: 'Қателер статистикасы',
    detail:
      'Барлық талданған қателер автоматты түрде сынып картасына жинақталып, мұғалімге сабақты жоспарлауға көмектеседі.',
    layer: 'analytics',
    icon: BarChart3,
  },
]

const LAYER_STYLES: Record<ArchNode['layer'], { badge: string; ring: string; label: string }> = {
  input: {
    badge: 'bg-sky-400/20 text-sky-200 ring-sky-300/35',
    ring: 'hover:border-sky-300/55',
    label: 'Енгізу және талдау',
  },
  symbolic: {
    badge: 'bg-emerald-400/22 text-emerald-200 ring-emerald-300/45',
    ring: 'hover:border-emerald-300/65',
    label: 'Математикалық тексеру',
  },
  ai: {
    badge: 'bg-violet-400/25 text-violet-100 ring-violet-300/45',
    ring: 'hover:border-violet-300/65',
    label: 'Тілдік модель / ЖИ көмекші',
  },
  analytics: {
    badge: 'bg-amber-400/20 text-amber-200 ring-amber-300/40',
    ring: 'hover:border-amber-300/60',
    label: 'Сынып аналитикасы',
  },
}

export function Slide08Architecture() {
  const [activeId, setActiveId] = useState<string>('verify')
  const activeNode = ARCH_NODES.find((n) => n.id === activeId) ?? ARCH_NODES[2]

  return (
    <section
      aria-label="08 / 15 — Жүйе архитектурасы"
      className="mx-auto flex h-full w-full max-w-[1320px] flex-col justify-center gap-5 px-5 sm:px-8"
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
              mode="chars"
              text="Жүйе архитектурасы"
              delay={0.35}
            />
          </h1>
          <AnimatedText
            as="p"
            mode="blur"
            text="Оқушы шешімінен мұғалім аналитикасына дейінгі гибридті деректер ағыны (кез келген түйінді басыңыз)"
            delay={0.75}
            stagger={0.03}
            className="mt-1 text-[14px] text-violet-100/82"
          />
        </div>

        <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-violet-100">
          <Layers className="h-3.5 w-3.5 text-violet-200" />
          <span>«Бір сурет мың сөзден артық!»</span>
        </span>
      </motion.div>

      {/* Interactive 6-Node Flowchart */}
      <InteractiveBentoCard maxTilt={1.5} className="p-5 sm:p-7">
        <div className="relative z-10">
          {/* Animated horizontal signal track behind desktop nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[54px] right-10 left-10 hidden h-[3px] overflow-hidden rounded-full bg-white/15 lg:block"
          >
            <motion.div
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-violet-200 to-transparent shadow-[0_0_16px_rgba(196,181,253,0.9)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
            {ARCH_NODES.map((node, index) => {
              const Icon = node.icon
              const selected = node.id === activeId
              const style = LAYER_STYLES[node.layer]
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  initial={{ opacity: 0, y: 26, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.35 + index * 0.11,
                    ease: CINEMATIC_EASE,
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex cursor-pointer flex-col items-start rounded-[22px] border p-4 text-left transition-all focus:outline-none ${
                    selected
                      ? 'border-violet-200/75 bg-violet-400/24 shadow-[0_0_28px_rgba(139,92,246,0.45)]'
                      : `border-white/15 bg-white/[0.06] ${style.ring}`
                  }`}
                >
                  <div className="mb-3 flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ring-1 ${style.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-[11px] font-bold tracking-wider text-white/55">
                      {node.step}
                    </span>
                  </div>

                  <div className="font-display text-[15px] font-extrabold leading-snug text-white">
                    {node.title}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-snug text-violet-100/82">
                    {node.short}
                  </p>

                  {index < ARCH_NODES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-violet-200/70 lg:block"
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Active Node Inspector Strip */}
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="bento-inner-pill mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5"
          >
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider ring-1 ${
                  LAYER_STYLES[activeNode.layer].badge
                }`}
              >
                {activeNode.step} • {LAYER_STYLES[activeNode.layer].label}
              </span>
              <span className="font-display text-[15px] font-extrabold text-white">
                {activeNode.title}:
              </span>
            </div>
            <p className="flex-1 text-[14px] leading-snug text-violet-50/92">
              {activeNode.detail}
            </p>
          </motion.div>
        </div>
      </InteractiveBentoCard>

      {/* Hybrid Approach Highlight Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...SLIDE_SPRING, delay: 0.6 }}
          className="bento-clay-panel bento-clay-emerald flex items-center gap-3.5 px-5 py-4 md:col-span-5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-300/40">
            <Cpu className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
              Дәлдік кепілі
            </div>
            <div className="font-display text-[15.5px] font-extrabold text-white">
              Математикалық тексеру (дәлдік)
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...SLIDE_SPRING, delay: 0.7 }}
          className="bento-clay-panel bento-clay-highlight flex items-center justify-center gap-2.5 px-4 py-4 text-center md:col-span-2"
        >
          <Sparkles className="h-5 w-5 text-amber-200" />
          <span className="font-display text-[14px] font-extrabold uppercase tracking-wide text-white">
            Гибридті тәсіл
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...SLIDE_SPRING, delay: 0.6 }}
          className="bento-clay-panel flex items-center gap-3.5 px-5 py-4 md:col-span-5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-400/25 text-violet-200 ring-1 ring-violet-300/40">
            <MessageCircleQuestion className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Педагогикалық қолдау
            </div>
            <div className="font-display text-[15.5px] font-extrabold text-white">
              Тілдік модель (түсіндіру)
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
