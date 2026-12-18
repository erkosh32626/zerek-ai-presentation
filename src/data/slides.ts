export interface SlideMeta {
  id: number
  number: string
  shortTitle: string
  title: string
  pose: 'wave' | 'think' | 'point' | 'jump' | 'thumb'
  bubbleText: string
  /** Whether the persistent 3D owl mascot is visible on this slide (false for wide tables/diagrams/dashboards) */
  showMascot: boolean
}

export const TOTAL_SLIDES = 15

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    number: '01',
    shortTitle: 'Титул',
    title: 'Zerek AI',
    pose: 'wave',
    bubbleText: 'Сәлем! Мен — Зерек. Есепті бірге талдайық!',
    showMascot: true,
  },
  {
    id: 2,
    number: '02',
    shortTitle: 'Неге маңызды?',
    title: 'Неге қателерді талдау маңызды?',
    pose: 'think',
    bubbleText: 'Қате жаман емес — үйренудің басталуы!',
    showMascot: true,
  },
  {
    id: 3,
    number: '03',
    shortTitle: 'Ғылыми аппарат',
    title: 'Ғылыми аппарат',
    pose: 'think',
    bubbleText: 'Мақсат айқын: дайын жауап емес, түсіну!',
    showMascot: true,
  },
  {
    id: 4,
    number: '04',
    shortTitle: 'Мәселе',
    title: 'Мәселе',
    pose: 'point',
    bubbleText: 'Біз жай ғана жауап бермейміз — үйретеміз!',
    showMascot: true,
  },
  {
    id: 5,
    number: '05',
    shortTitle: 'Ұқсас жүйелер',
    title: 'Ұқсас жүйелерге шолу',
    pose: 'point',
    bubbleText: 'Біз жауап бермейміз, үйретеміз!',
    showMascot: false,
  },
  {
    id: 6,
    number: '06',
    shortTitle: 'Ғылыми негіз',
    title: 'Педагогикалық-ғылыми негіз',
    pose: 'think',
    bubbleText: 'Қатенің түпкі себебін дәл табамыз!',
    showMascot: true,
  },
  {
    id: 7,
    number: '07',
    shortTitle: 'Жұмыс процесі',
    title: '4 сатылы жұмыс процесі',
    pose: 'point',
    bubbleText: 'Әр қадамды басып, ішін көріңіз!',
    showMascot: true,
  },
  {
    id: 8,
    number: '08',
    shortTitle: 'Архитектура',
    title: 'Жүйе архитектурасы',
    pose: 'point',
    bubbleText: 'Бір сурет мың сөзден артық!',
    showMascot: false,
  },
  {
    id: 9,
    number: '09',
    shortTitle: 'LIVE DEMO',
    title: 'Тікелей демонстрация',
    pose: 'jump',
    bubbleText: 'Қазір тікелей тексеріп көрейік!',
    showMascot: true,
  },
  {
    id: 10,
    number: '10',
    shortTitle: 'Нақты мысал',
    title: 'Нақты мысал',
    pose: 'think',
    bubbleText: 'Қатені бірге іздейік!',
    showMascot: false,
  },
  {
    id: 11,
    number: '11',
    shortTitle: 'Техникалық сынақ',
    title: 'Техникалық сынақ: қатені табу дәлдігі',
    pose: 'thumb',
    bubbleText: '50 есептің 46-сында қатені дәл таптым!',
    showMascot: true,
  },
  {
    id: 12,
    number: '12',
    shortTitle: 'Пилоттық тестілеу',
    title: 'Пилоттық тестілеу',
    pose: 'jump',
    bubbleText: 'Қатысушылардың бағасы өте жоғары!',
    showMascot: true,
  },
  {
    id: 13,
    number: '13',
    shortTitle: 'Мұғалім аналитикасы',
    title: 'Мұғалімге арналған аналитика',
    pose: 'point',
    bubbleText: 'Мұғалімге сыныптың картасын көрсетейін!',
    showMascot: false,
  },
  {
    id: 14,
    number: '14',
    shortTitle: 'Әдістеме және шектеулер',
    title: 'Әдістеме және шектеулер',
    pose: 'think',
    bubbleText: 'Шындықты ашық айтайық!',
    showMascot: false,
  },
  {
    id: 15,
    number: '15',
    shortTitle: 'Қорытынды',
    title: 'Қорытынды және болашақ',
    pose: 'wave',
    bubbleText: 'Назарларыңызға рахмет! Сұрақтарыңыз бар ма?',
    showMascot: true,
  },
]
