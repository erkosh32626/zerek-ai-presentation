export interface SlideMeta {
  id: number
  number: string
  shortTitle: string
  title: string
  pose: 'wave' | 'think' | 'point' | 'jump' | 'thumb'
  bubbleText: string
}

export const TOTAL_SLIDES = 9

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    number: '01',
    shortTitle: 'Титул',
    title: 'Zerek AI',
    pose: 'wave',
    bubbleText: 'Сәлем! Мен — Зерек. Есепті бірге талдайық!',
  },
  {
    id: 2,
    number: '02',
    shortTitle: 'Ғылыми аппарат',
    title: 'Ғылыми аппарат',
    pose: 'think',
    bubbleText: 'Мақсат айқын — дайын жауап емес, түсіну!',
  },
  {
    id: 3,
    number: '03',
    shortTitle: 'Мәселе және Салыстыру',
    title: 'Мәселе және Салыстыру',
    pose: 'point',
    bubbleText: 'Біз жай ғана жауап бермейміз — үйретеміз!',
  },
  {
    id: 4,
    number: '04',
    shortTitle: 'Ғылыми негіз',
    title: 'Ғылыми негіз',
    pose: 'think',
    bubbleText: 'Қатенің түпкі себебін дәл табамыз!',
  },
  {
    id: 5,
    number: '05',
    shortTitle: 'Жұмыс процесі',
    title: 'Жұмыс процесі',
    pose: 'point',
    bubbleText: 'Әр қадамды басып, ішін көріңіз!',
  },
  {
    id: 6,
    number: '06',
    shortTitle: 'LIVE DEMO',
    title: 'Тікелей демонстрация',
    pose: 'jump',
    bubbleText: 'Қазір тікелей тексеріп көрейік!',
  },
  {
    id: 7,
    number: '07',
    shortTitle: 'Техникалық сынақ',
    title: 'Техникалық сынақ',
    pose: 'thumb',
    bubbleText: '50 есептің 46-сында қатені дәл таптым!',
  },
  {
    id: 8,
    number: '08',
    shortTitle: 'Пилоттық тестілеу',
    title: 'Пилоттық тестілеу',
    pose: 'jump',
    bubbleText: 'Қатысушылардың бағасы өте жоғары!',
  },
  {
    id: 9,
    number: '09',
    shortTitle: 'Қорытынды және Болашақ',
    title: 'Қорытынды және Болашақ',
    pose: 'wave',
    bubbleText: 'Назарларыңызға рахмет! Сұрақтарыңыз бар ма?',
  },
]
