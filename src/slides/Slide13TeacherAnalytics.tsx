import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  BookOpenCheck,
  Flame,
  Lightbulb,
  PieChart,
  Sparkles,
  TrendingDown,
} from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import { CINEMATIC_EASE, SLIDE_SPRING } from '../lib/motion'

/** Illustrative demo data strictly marked as "Демо-деректер" */
const DEMO_ERROR_TYPES = [
  { name: 'Тұжырымдамалық', count: 14, fill: '#A78BFA' },
  { name: 'Процедуралық', count: 11, fill: '#38BDF8' },
  { name: 'Таңбалық', count: 9, fill: '#F472B6' },
  { name: 'Түрлендіру', count: 6, fill: '#FBBF24' },
  { name: 'Шартты оқу', count: 4, fill: '#34D399' },
]

const DEMO_HARD_TOPICS = [
  { topic: 'Қысқаша көбейту формулалары', level: 82, color: 'from-rose-400 to-amber-300' },
  { topic: 'Квадрат теңдеулер (таңбалар)', level: 68, color: 'from-violet-400 to-fuchsia-300' },
  { topic: 'Бөлшек-рационал өрнектер', level: 54, color: 'from-sky-400 to-cyan-300' },
]

const DEMO_PROGRESS = [
  { week: '1-апта', errors: 9 },
  { week: '2-апта', errors: 7 },
  { week: '3-апта', errors: 5 },
  { week: '4-апта', errors: 3 },
]

export function Slide13TeacherAnalytics() {
  return (
    <section
      aria-label="13 / 15 — Мұғалімге арналған аналитика"
      className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center gap-4 px-5 sm:px-8"
    >
      {/* Header Row with Explicit Demo-Data Badge */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-wrap items-end justify-between gap-3 px-1"
      >
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-amber-300/45 bg-amber-400/20 px-3 py-0.5 text-[11.5px] font-bold uppercase tracking-wider text-amber-100">
              Демо-деректер • Көрнекі үлгі
            </span>
          </div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[32px]">
            <AnimatedText
              mode="gradient"
              text="Мұғалімге арналған аналитика"
              delay={0.35}
            />
          </h1>
        </div>

        <span className="bento-inner-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-violet-100">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>«Мұғалімге сыныптың картасын көрсетейін!»</span>
        </span>
      </motion.div>

      {/* Top Row: 3 Dashboard Analytics Modules */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 1. Error Types by Class */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: CINEMATIC_EASE }}
          className="lg:col-span-5"
        >
          <InteractiveBentoCard maxTilt={2.2} className="h-full p-5">
            <div className="relative z-10 flex h-full flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-violet-100">
                  <PieChart className="h-3.5 w-3.5 text-violet-200" />
                  <span>1 • Сынып бойынша қате түрлері</span>
                </span>
              </div>
              <p className="text-[12.5px] text-violet-100/80">
                Қай түрдегі қате жиі кездеседі (демо-үлестірім)
              </p>

              <div className="h-[185px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={DEMO_ERROR_TYPES}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 6, bottom: 4 }}
                    barCategoryGap="24%"
                  >
                    <CartesianGrid
                      stroke="rgba(255,255,255,0.08)"
                      horizontal={false}
                    />
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={120}
                      tick={{ fill: '#EDE9FE', fontSize: 11.5, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.06)' }}
                      contentStyle={{
                        background: 'rgba(28, 20, 68, 0.95)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '14px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]} maxBarSize={18}>
                      {DEMO_ERROR_TYPES.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* 2. Hardest Topics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: CINEMATIC_EASE }}
          className="lg:col-span-4"
        >
          <InteractiveBentoCard maxTilt={2.2} className="h-full p-5">
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div>
                <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-rose-100">
                  <Flame className="h-3.5 w-3.5 text-rose-300" />
                  <span>2 • Ең қиын тақырыптар</span>
                </span>
                <p className="mt-2 text-[12.5px] text-violet-100/80">
                  Қай тақырыпта қате көп тіркелген (демо-индикатор)
                </p>
              </div>

              <div className="space-y-3.5">
                {DEMO_HARD_TOPICS.map((item, idx) => (
                  <div key={item.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px] font-semibold text-white">
                      <span className="truncate pr-2">{item.topic}</span>
                      <span className="text-violet-200">Жоғары</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/12">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: item.level / 100 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.65 + idx * 0.14,
                          ease: CINEMATIC_EASE,
                        }}
                        style={{ transformOrigin: '0% 50%' }}
                        className={`h-full w-full rounded-full bg-gradient-to-r ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>

        {/* 3. Individual Student Progress */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65, ease: CINEMATIC_EASE }}
          className="lg:col-span-3"
        >
          <InteractiveBentoCard maxTilt={2.2} className="h-full p-5">
            <div className="relative z-10 flex h-full flex-col gap-3">
              <span className="bento-inner-pill inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-emerald-100">
                <TrendingDown className="h-3.5 w-3.5 text-emerald-300" />
                <span>3 • Жеке оқушы прогресі</span>
              </span>
              <p className="text-[12.5px] text-violet-100/80">
                Қате қайталануы азайды ма (демо-тренд)
              </p>

              <div className="h-[175px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={DEMO_PROGRESS}
                    margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="demoProgGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34D399" stopOpacity={0.55} />
                        <stop offset="95%" stopColor="#34D399" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                    <XAxis
                      dataKey="week"
                      tick={{ fill: '#DDD6FE', fontSize: 10.5 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#C4B5FD', fontSize: 10.5 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="errors"
                      stroke="#34D399"
                      strokeWidth={2.6}
                      fill="url(#demoProgGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </InteractiveBentoCard>
        </motion.div>
      </div>

      {/* 4. Actionable Lesson Recommendation Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SLIDE_SPRING, delay: 0.78 }}
      >
        <div className="bento-clay-panel bento-clay-emerald flex flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-300/40">
              <Lightbulb className="h-5.5 w-5.5" />
            </span>
            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
                4 • Сабаққа ұсыныс
              </div>
              <p className="font-display text-[15.5px] font-extrabold text-white sm:text-[17px]">
                «Қысқаша көбейту формуласын қайталауға 10 минут бөліңіз»
              </p>
            </div>
          </div>

          <span className="bento-inner-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-emerald-100">
            <BookOpenCheck className="h-3.5 w-3.5" />
            <span>Автоматты сынып ұсынысы</span>
          </span>
        </div>
      </motion.div>
    </section>
  )
}
