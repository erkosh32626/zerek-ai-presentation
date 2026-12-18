import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertOctagon, Clock, HelpCircle, Sigma } from 'lucide-react'
import { AnimatedText } from '../components/AnimatedText'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

const WHY_ITEMS: ExpandableCardItem[] = [
  {
    id: 'problem-mark',
    badge: '01 • Мәселе',
    title: 'Мәселе',
    icon: <AlertOctagon className="h-3.5 w-3.5 text-rose-200" />,
    summary: (
      <p>
        Оқушы қате жібергенде көбіне тек «дұрыс емес» белгісін алады, қатенің
        себебі түсіндірілмейді.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Оқушы қате жібергенде көбіне тек «дұрыс емес» белгісін алады, қатенің
          себебі түсіндірілмейді.
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          Педагогикалық зерттеулер көрсеткендей (Hattie &amp; Timperley, 2007),
          кері байланыс тек баға қоюмен шектелмей, оқушыға қатесінің себебін
          түсінуге және келесі қадамын өзі түзетуге бағыт бергенде ғана тиімді
          болады.
        </div>
      </>
    ),
  },
  {
    id: 'teacher-time',
    badge: '02 • Уақыт тапшылығы',
    title: 'Мұғалімнің уақыты',
    icon: <Clock className="h-3.5 w-3.5 text-amber-200" />,
    summary: (
      <p>
        Сыныптағы 25–30 оқушының жазбасын жеке-жеке талдауға уақыт жетпейді.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Сыныптағы 25–30 оқушының жазбасын жеке-жеке талдауға уақыт жетпейді.
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          Күнделікті сабақта әр дәптерді қадам-қадаммен тексеріп шығу көп уақыт
          алатындықтан, оқушы өз қатесін кеш біледі — ал есеп шығарған сәттегі
          ойлау желісі ұмытылып үлгереді.
        </div>
      </>
    ),
  },
  {
    id: 'common-errors',
    badge: '03 • Алгебралық олқылықтар',
    title: 'Жиі қателер',
    icon: <Sigma className="h-3.5 w-3.5 text-sky-200" />,
    summary: (
      <p>Қысқаша көбейту формулалары, таңба қателері, амалдар реті.</p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Қысқаша көбейту формулалары, таңба қателері, амалдар реті.
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { label: 'Қысқаша көбейту', ex: '(a + b)² ≠ a² + b²' },
            { label: 'Таңба қатесі', ex: '−(x − 3) = −x + 3' },
            { label: 'Амалдар реті', ex: 'жақша → дәреже → көбейту' },
          ].map((item) => (
            <div key={item.label} className="bento-inner-pill rounded-2xl p-3.5">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
                {item.label}
              </div>
              <div className="mt-1 font-display text-[14.5px] font-bold text-white">
                {item.ex}
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'research-question',
    badge: '04 • Зерттеу сұрағы',
    title: 'Зерттеу сұрағы',
    accent: 'highlight',
    icon: <HelpCircle className="h-3.5 w-3.5 text-amber-200" />,
    summary: (
      <p className="font-medium text-white">
        Қатені түзетіп беруден гөрі, оқушыны қатені өзі табуға бағыттау тиімді
        ме?
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[17px] font-bold text-white">
          Қатені түзетіп беруден гөрі, оқушыны қатені өзі табуға бағыттау тиімді
          ме?
        </p>
        <div className="bento-inner-pill rounded-2xl p-4 text-[14px] text-violet-50/90">
          Бұл сұрақ «Zerek AI» жүйесінің өзегі: дайын жауапты көрсету оқушыны
          пассив көшіруге итермелейді, ал Сократтық бағыттаушы сұрақ дербес
          ойлау мен өзін-өзі түзету дағдысын қалыптастырады (Shute, 2008).
        </div>
      </>
    ),
  },
]

export function Slide02WhyErrors() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="02 / 15 — Неге қателерді талдау маңызды?"
      className="mx-auto grid h-full w-full max-w-[1280px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Persistent Owl (think) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-4"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: 4 Expandable Bento Cards */}
      <div className="flex h-full max-h-[620px] flex-col justify-center lg:col-span-8">
        <ExpandableBentoStage
          slideId="slide-02-why"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={WHY_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3.5 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              <AnimatedText
                mode="words"
                text="Неге қателерді талдау маңызды?"
                delay={0.42}
              />
            </h1>
            <AnimatedText
              as="p"
              mode="blur"
              text="Қате — бағаны төмендететін кедергі емес, түсінбеушілікті дәл көрсететін диагностикалық белгі"
              delay={0.85}
              stagger={0.035}
              className="mt-0.5 text-[13.5px] text-violet-100/80"
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WHY_ITEMS.map((item) => (
              <ExpandableBentoTile
                key={item.id}
                slideId="slide-02-why"
                item={item}
                isExpanded={expandedId === item.id}
                onExpand={setExpandedId}
                className="min-h-[184px]"
              />
            ))}
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
