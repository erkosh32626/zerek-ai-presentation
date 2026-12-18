import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart2, Clock, MessageSquareHeart, ThumbsUp } from 'lucide-react'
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

interface PilotDatum {
  label: string
  percent: number
  fraction: string
  fill: string
}

const PILOT_CHART_DATA: PilotDatum[] = [
  {
    label: 'Интерфейс пен Зерек түсініктілігі',
    percent: 90,
    fraction: '18 / 20',
    fill: '#A78BFA',
  },
  {
    label: 'Бағыттаушы сұрақ тиімділігі',
    percent: 85,
    fraction: '17 / 20',
    fill: '#34D399',
  },
]

function PilotBarChart({ height = 148 }: { height?: number }) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={PILOT_CHART_DATA}
          layout="vertical"
          margin={{ top: 6, right: 110, left: 6, bottom: 6 }}
          barCategoryGap="28%"
        >
          <CartesianGrid
            strokeDasharray="4 4"
            horizontal={false}
            stroke="rgba(255,255,255,0.14)"
          />
          <XAxis
            type="number"
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(v: number) => `${v}%`}
            tick={{ fill: '#DDD6FE', fontSize: 11.5 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.2)' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={220}
            tick={{ fill: '#F5F3FF', fontSize: 12.5, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.06)' }}
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) return null
              const row = payload[0].payload as PilotDatum
              return (
                <div className="rounded-2xl border border-white/25 bg-[#1B1342]/95 px-3.5 py-2 text-[12.5px] text-white shadow-xl backdrop-blur-xl">
                  <div className="font-bold text-violet-100">{row.label}</div>
                  <div className="mt-0.5 font-display text-[15px] font-extrabold text-white">
                    {row.percent}% ({row.fraction})
                  </div>
                </div>
              )
            }}
          />
          <Bar
            dataKey="percent"
            radius={[0, 12, 12, 0]}
            maxBarSize={30}
            animationDuration={1100}
            animationEasing="ease-out"
          >
            {PILOT_CHART_DATA.map((entry) => (
              <Cell key={entry.label} fill={entry.fill} />
            ))}
            <LabelList
              dataKey="percent"
              position="right"
              formatter={(value: unknown) => {
                const num = Number(value)
                const compact = num === 90 ? '18/20' : num === 85 ? '17/20' : ''
                return compact ? `${num}% (${compact})` : `${num}%`
              }}
              style={{ fill: '#FFFFFF', fontSize: 12.5, fontWeight: 700 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

const PILOT_ITEMS: ExpandableCardItem[] = [
  {
    id: 'clarity',
    badge: '18 / 20 қатысушы',
    title: '90% (18/20)',
    displayTitle: (
      <span>
        <CountUp to={90} suffix="%" delay={0.14} />{' '}
        <span className="text-[15px] font-bold text-violet-200">
          (<CountUp to={18} delay={0.18} />
          /20)
        </span>
      </span>
    ),
    accent: 'highlight',
    icon: <ThumbsUp className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="text-[13px] leading-snug">
        Интерфейс пен Зерек көмекшісінің түсініктілігін жоғары бағалады
        (субъективті пікір).
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          90% (18/20) — Интерфейс пен Зерек көмекшісінің түсініктілігін жоғары
          бағалады (субъективті пікір).
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4 text-[14px]">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Сауалнама форматы
            </div>
            <p className="text-violet-100/85">
              20 қатысушымен өткізілген онлайн экспресс-сынақ және сауалнама
              нәтижесі.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4 text-[14px]">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Сынақ ортасы
            </div>
            <p className="text-violet-50/90">
              Браузердегі «ЕсепТалдау AI» ашық веб-прототипі
              (eseptaldau-ai.vercel.app) арқылы жүргізілген 20 қатысушылық
              пилоттық тестілеу.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'socratic',
    badge: '17 / 20 қатысушы',
    title: '85% (17/20)',
    displayTitle: (
      <span>
        <CountUp to={85} suffix="%" delay={0.21} />{' '}
        <span className="text-[15px] font-bold text-emerald-200">
          (<CountUp to={17} delay={0.25} />
          /20)
        </span>
      </span>
    ),
    accent: 'emerald',
    icon: <MessageSquareHeart className="h-3.5 w-3.5 text-emerald-200" />,
    summary: (
      <p className="text-[13px] leading-snug">
        Дайын жауаптан гөрі бағыттаушы сұрақ есепті түсінуге тиімдірек деп
        санайтынын белгіледі.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          85% (17/20) — Дайын жауаптан гөрі бағыттаушы сұрақ есепті түсінуге
          тиімдірек деп санайтынын белгіледі.
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-emerald-200">
            Педагогикалық қорытынды
          </div>
          <p>
            Қатысушылардың басым бөлігі (17/20) дайын жауапты бірден көрсетуден
            гөрі Сократтық бағыттаушы сұрақ арқылы өз қатесін табу тақырыпты
            түсінуге тиімдірек екенін атап өтті (Shute, 2008 қағидасымен
            үйлеседі).
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'latency',
    badge: 'Жылдамдық',
    title: '~1,8 секунд',
    displayTitle: (
      <CountUp
        to={1.8}
        decimals={1}
        decimalSeparator=","
        prefix="~"
        suffix=" секунд"
        delay={0.28}
      />
    ),
    icon: <Clock className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="text-[13px] leading-snug">
        Орташа жауап беру уақыты (веб-прототиптегі толық тексеру циклі).
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          ~1,8 секунд — Орташа жауап беру уақыты.
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
            Өлшеу шарты
          </div>
          <p>
            Браузердегі веб-прототип (eseptaldau-ai.vercel.app) арқылы
            алгебралық қадамдарды офлайн символдық тексеру және тілдік модель
            көмекшісінен Сократтық жауап алу циклі (стандартты интернет
            байланысы жағдайында).
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'pilot-chart',
    badge: 'Сауалнама графигі • 20 қатысушы',
    title: 'Экспресс-сынақ нәтижелерінің диаграммасы',
    icon: <BarChart2 className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <div className="mt-1">
        <PilotBarChart height={148} />
      </div>
    ),
    expandedContent: (
      <>
        <p className="text-[14.5px] text-violet-100/90">
          20 қатысушымен өткізілген онлайн экспресс-сынақ және сауалнама
          нәтижесі (пайдаланушы пікірі мен ыңғайлылық бағасы).
        </p>
        <div className="bento-inner-pill rounded-2xl p-4">
          <PilotBarChart height={190} />
        </div>
        <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px] text-violet-50/90">
          Деректер алғашқы пилоттық онлайн экспресс-сынақ (n = 20) негізінде
          жиналды; кең ауқымды мектеп эксперименті келесі кезеңге жоспарланған.
        </div>
      </>
    ),
  },
]

export function Slide08Pilot() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="08 / 09 — Пилоттық тестілеу"
      className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (jump) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-3"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: 3 Expandable KPI Cards + Recharts Chart */}
      <div className="flex h-full max-h-[630px] flex-col justify-center lg:col-span-9">
        <ExpandableBentoStage
          slideId="slide-08"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={PILOT_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-[26px]">
<AnimatedText mode="chars" text="Пилоттық тестілеу" delay={0.45} />
</h1>
            <AnimatedText as="p" mode="blur" text="20 қатысушымен өткізілген онлайн экспресс-сынақ және сауалнама нәтижесі (пайдаланушы пікірі мен ыңғайлылық бағасы)." delay={0.9} stagger={0.04} className="mt-1 text-[13.5px] leading-snug text-violet-100/85" />
          </motion.div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {PILOT_ITEMS.slice(0, 3).map((item) => (
              <ExpandableBentoTile
                key={item.id}
                slideId="slide-08"
                item={item}
                isExpanded={expandedId === item.id}
                onExpand={setExpandedId}
                className="min-h-[168px]"
              />
            ))}
          </div>

          <div className="mt-3.5">
            <ExpandableBentoTile
              slideId="slide-08"
              item={PILOT_ITEMS[3]}
              isExpanded={expandedId === PILOT_ITEMS[3].id}
              onExpand={setExpandedId}
              maxTilt={3}
            />
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
