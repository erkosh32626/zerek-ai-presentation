import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, CheckCircle2, TrendingUp } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CountUp } from '../components/CountUp'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

interface BenchmarkDatum {
  name: string
  shortLabel: string
  accuracy: number
  solved: string
  compactSolved: string
  fill: string
}

const BENCHMARK_DATA: BenchmarkDatum[] = [
  {
    name: 'Базалық тілдік модель (Gemini, тексеру модулінсіз)',
    shortLabel: 'Базалық тілдік модель',
    accuracy: 78,
    solved: '39 / 50 есеп',
    compactSolved: '39/50',
    fill: '#8B7AE6',
  },
  {
    name: 'Zerek AI гибриді',
    shortLabel: 'Zerek AI гибриді',
    accuracy: 92,
    solved: '46 / 50 есеп',
    compactSolved: '46/50',
    fill: '#34D399',
  },
]

function SingleLineBarLabel(props: {
  x?: number | string
  y?: number | string
  width?: number | string
  value?: unknown
}) {
  const x = Number(props.x ?? 0)
  const y = Number(props.y ?? 0)
  const width = Number(props.width ?? 0)
  const val = Number(props.value ?? 0)
  const row = BENCHMARK_DATA.find((d) => d.accuracy === val)
  const text = row ? `${val}% (${row.compactSolved})` : `${val}%`

  return (
    <text
      x={x + width / 2}
      y={y - 9}
      fill="#FFFFFF"
      textAnchor="middle"
      fontSize={13}
      fontWeight={700}
    >
      {text}
    </text>
  )
}

function BenchmarkChart({ height = 200 }: { height?: number }) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={BENCHMARK_DATA}
          margin={{ top: 26, right: 18, left: -12, bottom: 4 }}
          barCategoryGap="32%"
        >
          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
            stroke="rgba(255,255,255,0.14)"
          />
          <XAxis
            dataKey="shortLabel"
            tick={{ fill: '#EDE9FE', fontSize: 12.5, fontWeight: 600 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(v: number) => `${v}%`}
            tick={{ fill: '#DDD6FE', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.06)' }}
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null
              const row = payload[0].payload as BenchmarkDatum
              return (
                <div className="rounded-2xl border border-white/25 bg-[#1B1342]/95 px-3.5 py-2.5 text-[12.5px] text-white shadow-xl backdrop-blur-xl">
                  <div className="font-bold text-violet-100">{row.name}</div>
                  <div className="mt-1 font-display text-[15px] font-extrabold text-white">
                    {row.accuracy}% ({row.solved})
                  </div>
                </div>
              )
            }}
          />
          <Bar
            dataKey="accuracy"
            radius={[14, 14, 4, 4]}
            maxBarSize={92}
            animationDuration={1100}
            animationEasing="ease-out"
          >
            {BENCHMARK_DATA.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
            <LabelList dataKey="accuracy" content={SingleLineBarLabel} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

const BENCHMARK_ITEMS: ExpandableCardItem[] = [
  {
    id: 'benchmark-chart',
    badge: 'Салыстырмалы график • 50 кейс',
    title: 'Қатені табу дәлдігі (%)',
    icon: <BarChart3 className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <div className="mt-1 space-y-2">
        <BenchmarkChart height={198} />
        <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
          <span className="text-violet-100/88">
            Базалық тілдік модель (Gemini, тексеру модулінсіз):{' '}
            <strong className="text-white">
              <CountUp to={78} suffix="%" delay={0.18} />
            </strong>{' '}
            (<CountUp to={39} delay={0.22} /> / 50 есеп)
          </span>
          <span className="font-bold text-emerald-300">
            Zerek AI гибриді:{' '}
            <CountUp to={92} suffix="%" delay={0.25} /> (
            <CountUp to={46} delay={0.28} /> / 50 есеп)
          </span>
        </div>
      </div>
    ),
    expandedContent: (
      <>
        <p className="text-[14.5px] text-violet-100/90">
          8–10-сынып алгебрасынан іріктелген 50 типтік есептік кейс бойынша
          ішкі салыстырмалы сынақ (Абай атындағы ҚазҰПУ, МФК-241 жоба тобының
          бағдарламалық тексерісі).
        </p>
        <div className="bento-inner-pill rounded-2xl p-4">
          <BenchmarkChart height={235} />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px]">
            <div className="font-bold text-violet-200">
              Базалық тілдік модель (Gemini, тексеру модулінсіз)
            </div>
            <div className="mt-1 font-display text-xl font-extrabold text-white">
              78%{' '}
              <span className="text-[14px] font-semibold text-violet-200">
                (39 / 50 есеп)
              </span>
            </div>
          </div>
          <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px]">
            <div className="font-bold text-emerald-200">Zerek AI гибриді</div>
            <div className="mt-1 font-display text-xl font-extrabold text-white">
              92%{' '}
              <span className="text-[14px] font-semibold text-emerald-200">
                (46 / 50 есеп)
              </span>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'benchmark-highlight',
    badge: 'Негізгі қорытынды',
    title: '+14 пайыздық тармаққа жоғары дәлдік',
    displayTitle: (
      <span>
        <CountUp to={14} prefix="+" delay={0.22} className="text-emerald-200" />{' '}
        пайыздық тармаққа жоғары дәлдік
      </span>
    ),
    accent: 'emerald',
    icon: <TrendingUp className="h-3.5 w-3.5 text-emerald-200" />,
    summary: (
      <p className="text-white/95">
        Математикалық тексеру модулі арқасында есептеу қателері айтарлықтай
        азаяды (50 кейстің{' '}
        <strong className="text-emerald-200">
          <CountUp to={4} delay={0.32} />
        </strong>
        -еуінде ғана дәлсіздік байқалды).
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          +14 пайыздық тармаққа жоғары дәлдік — математикалық тексеру модулі
          арқасында есептеу қателері айтарлықтай азаяды (50 кейстің 4-еуінде
          ғана дәлсіздік байқалды).
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Гибридті артықшылық</span>
            </div>
            <p className="text-[14px] text-violet-50/90">
              Математикалық тексеру модулі + тілдік модель / ЖИ көмекші
              үйлесімі: 39/50-ден 46/50-ге дейін өсті.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              4 дәлсіздік кейсін талдау
            </div>
            <p className="text-[14px] text-violet-50/90">
              Қалған 4 кейстегі дәлсіздіктер негізінен мәтіндік есепті теңдеуге
              еркін сөз тіркестерімен түрлендіру және стандартты емес жазба
              үлгілерін тану шекарасына байланысты.
            </p>
          </div>
        </div>
      </>
    ),
  },
]

export function Slide07Benchmark() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="11 / 15 — Техникалық сынақ"
      className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (thumb) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-3"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: Subtitle + Recharts Bar Chart + Expandable Accent Card */}
      <div className="flex h-full max-h-[630px] flex-col justify-center lg:col-span-9">
        <ExpandableBentoStage
          slideId="slide-07"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={BENCHMARK_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[26px]">
<AnimatedText mode="words" text="Техникалық сынақ нәтижесі" delay={0.45} />
</h1>
            <AnimatedText as="p" mode="blur" text="8–10-сынып алгебрасынан іріктелген 50 типтік есептік кейс бойынша ішкі салыстырмалы сынақ (МФК-241 жоба тобы)." delay={0.9} stagger={0.04} className="mt-1 text-[13.5px] leading-snug text-violet-100/85" />
          </motion.div>

          <div className="flex flex-col gap-3.5">
            <ExpandableBentoTile
              slideId="slide-07"
              item={BENCHMARK_ITEMS[0]}
              isExpanded={expandedId === BENCHMARK_ITEMS[0].id}
              onExpand={setExpandedId}
              maxTilt={3}
            />
            <ExpandableBentoTile
              slideId="slide-07"
              item={BENCHMARK_ITEMS[1]}
              isExpanded={expandedId === BENCHMARK_ITEMS[1].id}
              onExpand={setExpandedId}
              maxTilt={4}
            />
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
