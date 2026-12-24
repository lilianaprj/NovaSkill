export type MonthKey = 'june' | 'july' | 'august'
export type FunnelKey = 'warm' | 'hot'

export interface MonthDatum {
  key: MonthKey
  label: string
  shortLabel: string
  warm: number
  hot: number
  growth: number | null
}

export const MONTHS: MonthDatum[] = [
  { key: 'june', label: 'Июнь', shortLabel: 'Июнь', warm: 92, hot: 9, growth: null },
  { key: 'july', label: 'Июль', shortLabel: 'Июль', warm: 127, hot: 14, growth: 38.0 },
  { key: 'august', label: 'Август', shortLabel: 'Август', warm: 176, hot: 18, growth: 38.6 },
]

export const FUNNELS = {
  warm: {
    label: 'Тёплые контакты',
    shortLabel: 'Тёплые',
    description: 'Из 100 тёплых контактов',
    rates: [64, 18, 7],
  },
  hot: {
    label: 'Горячие заявки',
    shortLabel: 'Горячие',
    description: 'Из 100 горячих заявок',
    rates: [82, 61, 43],
  },
} as const

export const FUNNEL_STAGES = [
  'Начали диалог',
  'Оформили заказ или внесли деньги',
  'Полностью оплатили за 14 дней',
]

export const WORK = {
  usefulHoursPerDay: 48,
  hoursPerShift: 7,
  operatingDays: 7,
  shiftsPerWeekFiveTwo: 5,
  reserveRate: 0.2,
}

export const EXACT_PER_SHIFT = WORK.usefulHoursPerDay / WORK.hoursPerShift
export const BASE_FIVE_TWO = Math.ceil(
  (EXACT_PER_SHIFT * WORK.operatingDays) / WORK.shiftsPerWeekFiveTwo,
)
export const RESERVE_STAFF = Math.ceil(BASE_FIVE_TWO * (1 + WORK.reserveRate))

export const fmt = (value: number, digits = 0) =>
  new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
