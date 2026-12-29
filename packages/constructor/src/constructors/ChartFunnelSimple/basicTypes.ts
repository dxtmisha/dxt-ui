import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartFunnelSimplePropsBasic } from './props'

/** Raw input stage for ChartFunnelSimple / Исходный этап воронки для ChartFunnelSimple */
export type ChartFunnelSimpleItem = {
  /** Optional stable unique key / Необязательный стабильный уникальный ключ */
  key?: string
  /** Funnel stage label / Название этапа воронки */
  label: string
  /** Non-negative numeric volume at this stage / Неотрицательный объём на этапе */
  value: number
  /** Optional formatted value override / Необязательная отформатированная подпись значения */
  valueLabel?: string
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
}

/** Input array for ChartFunnelSimple / Входной массив данных для ChartFunnelSimple */
export type ChartFunnelSimpleList = readonly ChartFunnelSimpleItem[]

/** Normalized funnel stage with bar width and conversion ratios / Нормализованный этап воронки с шириной и конверсией */
export type ChartFunnelSimpleStage = {
  /** Unique stage key / Уникальный ключ этапа */
  key: string
  /** Zero-based stage index / Индекс этапа с нуля */
  index: number
  /** Funnel stage label / Название этапа воронки */
  label: string
  /** Numeric volume / Числовое значение */
  value: number
  /** Formatted volume string / Отформатированное значение */
  formattedValue: string
  /** Share percentage relative to maximum stage value / Доля в процентах относительно максимального этапа */
  widthPercent: `${number}%`
  /** Share relative to the first stage in [0..100] / Доля относительно первого этапа в [0..100] */
  totalPercent: number
  /** Formatted share relative to first stage / Отформатированная доля от первого этапа */
  totalPercentLabel: string
  /** Step-to-step conversion percentage relative to the previous stage / Конверсия относительно предыдущего этапа */
  conversionPercent?: number
  /** Formatted step-to-step conversion badge text / Отформатированная подпись конверсии перехода */
  conversionLabel?: string
  /** Resolved palette name / Итоговое название палитры */
  palette?: string
  /** Fallback tonal opacity when no palette is supplied / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
}

/** Component registration map for embedding ChartFunnelSimple / Карта регистрации для встраивания ChartFunnelSimple */
export type ChartFunnelSimpleComponentInclude = {
  /** ChartFunnelSimple component reference / Ссылка на компонент ChartFunnelSimple */
  chartFunnelSimple?: object
}

/** Props inclusion contract for parents forwarding ChartFunnelSimple attributes / Контракт свойств для родителей, передающих атрибуты ChartFunnelSimple */
export type ChartFunnelSimplePropsInclude<
  ChartFunnelSimple extends ChartFunnelSimplePropsBasic = ChartFunnelSimplePropsBasic
> = {
  /** Additional attributes forwarded to ChartFunnelSimple / Дополнительные атрибуты, передаваемые в ChartFunnelSimple */
  chartFunnelSimpleAttrs?: ConstrBind<ChartFunnelSimple>
}
