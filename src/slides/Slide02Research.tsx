import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, FlaskConical, ListChecks, Target } from 'lucide-react'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { AnimatedText } from '../components/AnimatedText'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

const RESEARCH_ITEMS: ExpandableCardItem[] = [
  {
    id: 'goal',
    badge: '01 • Мақсат',
    title: 'Мақсаты',
    icon: <Target className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="line-clamp-3">
        Дайын жауап бермей, қатенің нақты қадамын тауып, бағыттаушы сұрақтармен
        өзін-өзі түзетуге жетелейтін «Zerek AI» жүйесін әзірлеу және пилоттық
        сынақтан өткізу.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Дайын жауап бермей, қатенің нақты қадамын тауып, бағыттаушы сұрақтармен
          өзін-өзі түзетуге жетелейтін «Zerek AI» жүйесін әзірлеу және пилоттық
          сынақтан өткізу.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Күтілетін нәтиже
            </div>
            <p className="text-[14px] text-violet-50/90">
              Оқушы дайын шешімді көшірмей, қате жіберген нақты қадамын өзі
              түсініп түзетеді.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Жоба базасы және ортасы
            </div>
            <p className="text-[14px] text-violet-50/90">
              Абай атындағы ҚазҰПУ, МФК-241 тобының ғылыми жобасы; браузерде
              қосымша бағдарламасыз жұмыс істейтін «ЕсепТалдау AI» веб-прототипі
              (eseptaldau-ai.vercel.app).
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'object-subject',
    badge: '02 • Нысан және Пән',
    title: 'Нысаны мен Пәні',
    icon: <Compass className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="line-clamp-3">
        8–10-сыныптардағы алгебраны оқыту үдерісі; қателерді қадамдап талдау
        және Сократтық кері байланыс әдістемесі.
      </p>
    ),
    expandedContent: (
      <>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Зерттеу нысаны
            </div>
            <p className="text-[15px] font-medium text-white">
              8–10-сыныптардағы алгебраны оқыту үдерісі.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Зерттеу пәні
            </div>
            <p className="text-[15px] font-medium text-white">
              Қателерді қадамдап талдау және Сократтық кері байланыс әдістемесі.
            </p>
          </div>
        </div>
        <div className="bento-inner-pill rounded-2xl p-4">
          <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
            Қамтылатын алгебра тақырыптары
          </div>
          <p className="text-[14px] text-violet-50/90">
            Қысқаша көбейту формулалары, квадрат теңдеулер, сызықтық
            теңсіздіктер, бөлшек-рационал өрнектер және логарифмдік теңдеулер.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'hypothesis',
    badge: '03 • Болжам',
    title: 'Болжамы',
    icon: <FlaskConical className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p className="line-clamp-3">
        Математикалық тексеру модулі мен бағыттаушы сұрақтарды біріктіру қатені
        табу дәлдігін арттырып, оқушының дербес ойлауына оң ықпал етеді деп
        болжаймыз.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Математикалық тексеру модулі мен бағыттаушы сұрақтарды біріктіру
          қатені табу дәлдігін арттырып, оқушының дербес ойлауына оң ықпал етеді
          деп болжаймыз.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Техникалық фактор
            </div>
            <p className="text-[14px] text-violet-50/90">
              Математикалық тексеру модулі формулалық теңбе-теңдікті нақты
              тексереді.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Бағалау өлшемдері
            </div>
            <p className="text-[14px] text-violet-50/90">
              50 алгебралық кейсте қатенің бастапқы қадамын дәл табу пайызы
              (таза тілдік модельмен салыстыру) және 20 қатысушының сауалнама
              арқылы берген ыңғайлылық пен түсініктілік бағасы.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'tasks',
    badge: '04 • Міндеттер',
    title: 'Міндеттері',
    icon: <ListChecks className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <ul className="space-y-1 text-[13px]">
        <li>1) Педагогикалық негіздерді айқындау;</li>
        <li>2) 4 сатылы жүйені жасау;</li>
        <li>3) 50 есептік кейспен дәлдікті тексеру;</li>
        <li>4) 20 қатысушымен пилоттық сынақ өткізу.</li>
      </ul>
    ),
    expandedContent: (
      <>
        <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            'Педагогикалық негіздерді айқындау',
            '4 сатылы жүйені жасау',
            '50 есептік кейспен дәлдікті тексеру',
            '20 қатысушымен пилоттық сынақ өткізу',
          ].map((task, idx) => (
            <li
              key={task}
              className="bento-inner-pill flex items-start gap-3 rounded-2xl p-3.5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/35 text-[12px] font-bold text-white ring-1 ring-white/25">
                {idx + 1}
              </span>
              <span className="text-[14.5px] font-semibold text-white">
                {task}
              </span>
            </li>
          ))}
        </ol>
        <div className="bento-inner-pill rounded-2xl p-4">
          <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
            Іске асыру реттілігі
          </div>
          <p className="text-[14px] text-violet-50/90">
            1) Ньюман (1977) және Радатц (1979) әдістемелерін жүйелеу → 2) 4
            сатылы гибридті веб-прототипті құру → 3) 50 кейс бойынша ішкі
            дәлдікті тексеру → 4) 20 қатысушымен пилоттық сынақ және сауалнама
            талдауы.
          </p>
        </div>
      </>
    ),
  },
]

export function Slide02Research() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      aria-label="02 / 09 — Ғылыми аппарат"
      className="mx-auto grid h-full w-full max-w-[1260px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (think) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-4"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: Expandable Bento Stage */}
      <div className="flex h-full max-h-[620px] flex-col justify-center lg:col-span-8">
        <ExpandableBentoStage
          slideId="slide-02"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={RESEARCH_ITEMS}
        >
          <motion.div
            variants={STAGGER_ITEM}
            className="mb-3.5 flex items-end justify-between gap-4 px-1"
          >
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
<AnimatedText mode="chars" text="Ғылыми аппарат" delay={0.45} />
</h1>
              <AnimatedText as="p" mode="blur" text="Толығырақ көру үшін кез келген карточканы басыңыз" delay={0.9} stagger={0.04} className="mt-0.5 text-[13.5px] text-violet-100/80" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RESEARCH_ITEMS.map((item) => (
              <ExpandableBentoTile
                key={item.id}
                slideId="slide-02"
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
