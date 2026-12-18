import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  BookOpen,
  Bot,
  Calculator,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import photomathLogo from '../assets/logos/photomath.png'
import { AnimatedText } from '../components/AnimatedText'
import { InteractiveBentoCard } from '../components/BentoSurface'
import {
  ExpandableBentoStage,
  ExpandableBentoTile,
  type ExpandableCardItem,
} from '../components/ExpandableBento'
import { MascotSlot } from '../components/MascotSlot'
import { SLIDE_SPRING, STAGGER_ITEM } from '../lib/motion'

const COMPARISON_ITEMS: ExpandableCardItem[] = [
  {
    id: 'photomath',
    badge: 'Бағдарлама',
    title: 'Photomath',
    displayTitle: (
      <span className="inline-flex items-center gap-3">
        <img
          src={photomathLogo}
          alt="Photomath логотипі"
          draggable={false}
          className="h-9 w-9 shrink-0 rounded-xl object-cover opacity-[0.78] ring-1 ring-white/25 shadow-[0_6px_16px_rgba(12,6,34,0.45)]"
        />
        <span>Photomath</span>
      </span>
    ),
    icon: <Calculator className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>
        Дайын дұрыс шешімді береді, оқушының өз қатесін талдауына бағытталмаған.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Дайын дұрыс шешімді береді, оқушының өз қатесін талдауына
          бағытталмаған.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Негізгі шектеу
            </div>
            <p className="text-[14px] text-violet-50/90">
              Оқушының өз дәптеріндегі қате қадамын талдамайды — тек дұрыс үлгі
              шешімді ұсынады.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Салыстырмалы дереккөз
            </div>
            <p className="text-[14px] text-violet-50/90">
              Photomath / Symbolab сияқты құралдарда қателер таксономиясы,
              Сократтық диалог және сынып аналитикасы қамтылмаған (Lagrange et
              al., 2024; авторлық салыстырмалы талдау).
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'general-chatbots',
    badge: 'Тілдік модель / ЖИ көмекші',
    title: 'Жалпы ЖИ чат-боттары',
    icon: <Bot className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>
        Көпқадамды алгебралық түрлендірулерде таңбалық қателер жіберуі мүмкін,
        мұғалімге арналған сынып панелі жоқ.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Көпқадамды алгебралық түрлендірулерде таңбалық қателер жіберуі мүмкін,
          мұғалімге арналған сынып панелі жоқ.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Ерекшелігі мен тәуекелі
            </div>
            <p className="text-[14px] text-violet-50/90">
              Математикалық тексеру модулінсіз жұмыс істейтін тілдік модель
              алгебралық түрлендірулерде дәлсіздікке жол беруі ықтимал.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Ғылыми дәлел және мысал
            </div>
            <p className="text-[14px] text-violet-50/90">
              Жақша ашу кезінде таңбадан жаңылу («−(x − 3) = −x − 3») немесе
              оқушының дұрыс қадамын қате деп бағалау тәуекелі (Li et al., 2024;
              Yin et al., 2025).
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'traditional-its',
    badge: 'Интеллектуалды оқыту жүйесі',
    title: 'Дәстүрлі оқыту бағдарламалары',
    icon: <BookOpen className="h-3.5 w-3.5 text-violet-200" />,
    summary: (
      <p>Қатаң шаблондарға негізделген, көбіне ағылшын тілінде.</p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-medium text-white">
          Қатаң шаблондарға негізделген, көбіне ағылшын тілінде.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Педагогикалық шектеу
            </div>
            <p className="text-[14px] text-violet-50/90">
              Дәстүрлі интеллектуалды оқыту жүйесі алдын ала жазылған сценарийден
              шыға алмайды және қазақ тіліндегі мектеп бағдарламасына толық
              бейімделмеген.
            </p>
          </div>
          <div className="bento-inner-pill rounded-2xl p-4">
            <div className="mb-1 text-[11.5px] font-bold uppercase tracking-wider text-violet-200">
              Әдебиетке шолу негізі
            </div>
            <p className="text-[14px] text-violet-50/90">
              ВанЛен (VanLehn, 2011) шолуындағы қадамдық интеллектуалды оқыту
              жүйелері статикалық кеңестер мен шектеулі санаттарға сүйенеді және
              негізінен ағылшын тіліндегі ортаға арналған.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'zerek-ai',
    badge: 'Біздің шешім',
    title: 'Zerek AI',
    accent: 'highlight',
    icon: <Sparkles className="h-3.5 w-3.5 text-amber-200" />,
    summary: (
      <p className="font-medium text-white">
        Математикалық тексеру + Сократтық бағыттаушы сұрақ + Толық қазақша
        интерфейс + Қателер аналитикасы.
      </p>
    ),
    expandedContent: (
      <>
        <p className="text-[16px] font-semibold text-white">
          Математикалық тексеру + Сократтық бағыттаушы сұрақ + Толық қазақша
          интерфейс + Қателер аналитикасы.
        </p>
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            'Математикалық тексеру модулі арқылы нақты формулалық бақылау',
            'Дайын жауап орнына Сократтық бағыттаушы сұрақтар',
            'Толық қазақша интерфейс және оқушыға жайлы Зерек көмекшісі',
            'Мұғалімге арналған қателер аналитикасы',
          ].map((point) => (
            <li
              key={point}
              className="bento-inner-pill flex items-start gap-2.5 rounded-2xl p-3.5 text-[14px] text-white"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="bento-inner-pill rounded-2xl p-3.5 text-[13.5px] text-violet-50/90">
          <strong>Салыстыру өлшемдері</strong> (VanLehn, 2011; Lagrange et al.,
          2024; Li et al., 2024): қадамдық тексеру (гибридті), қателер
          таксономиясы (Ньюман + Радатц, 5 санат), кері байланыс (Сократтық
          сұрақ + микро-жаттығу), толық қазақ тілі және мұғалім панелі.
        </div>
      </>
    ),
  },
]

export function Slide03Problem() {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const competitors = COMPARISON_ITEMS.slice(0, 3)
  const zerekItem = COMPARISON_ITEMS[3]

  return (
    <section
      aria-label="04 / 15 — Мәселе"
      className="mx-auto grid h-full w-full max-w-[1400px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
    >
      {/* Left: Zerek Mascot (point) */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={SLIDE_SPRING}
        className="flex flex-col items-center justify-center lg:col-span-3"
      >
        <MascotSlot size="md" />
      </motion.div>

      {/* Right: Split Screen — Left (Problem + Zerek AI) vs Right (3 Competitors) */}
      <div className="flex h-full max-h-[640px] flex-col justify-center lg:col-span-9">
        <ExpandableBentoStage
          slideId="slide-03"
          expandedId={expandedId}
          onExpandedChange={setExpandedId}
          items={COMPARISON_ITEMS}
        >
          <motion.div variants={STAGGER_ITEM} className="mb-3 px-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              <AnimatedText mode="words" text="Мәселе" delay={0.42} />
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch">
            {/* Split Left: Problem Statement + Zerek AI Highlighted Solution */}
            <div className="flex flex-col gap-3.5 md:col-span-5">
              <InteractiveBentoCard
                staggered
                maxTilt={3}
                className="px-5 py-4"
              >
                <div className="relative z-10 flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/35">
                    <AlertCircle className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-amber-200/90">
                      Негізгі мәселе
                    </div>
                    <p className="mt-1 text-[13.5px] leading-snug font-medium text-white/95">
                      Сыныптағы әр оқушының шешімін жеке-жеке талдап, жедел кері
                      байланыс беру мұғалімнен көп уақыт алады; ал кең таралған
                      құралдар көбіне дайын жауап ұсынады.
                    </p>
                  </div>
                </div>
              </InteractiveBentoCard>

              <div className="flex-1">
                <ExpandableBentoTile
                  slideId="slide-03"
                  item={zerekItem}
                  isExpanded={expandedId === zerekItem.id}
                  onExpand={setExpandedId}
                  className="min-h-[210px]"
                />
              </div>
            </div>

            {/* Split Right: Existing Alternatives Stack */}
            <div className="flex flex-col justify-between gap-3 md:col-span-7">
              {competitors.map((item) => (
                <div key={item.id} className="flex-1">
                  <ExpandableBentoTile
                    slideId="slide-03"
                    item={item}
                    isExpanded={expandedId === item.id}
                    onExpand={setExpandedId}
                    className="min-h-[126px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </ExpandableBentoStage>
      </div>
    </section>
  )
}
