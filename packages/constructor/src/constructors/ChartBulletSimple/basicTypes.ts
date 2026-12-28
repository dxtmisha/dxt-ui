import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartBulletSimplePropsBasic } from './props'

/** Raw input KPI item for ChartBulletSimple / Исходный элемент KPI для ChartBulletSimple */
export type ChartBulletSimpleItem = {
  /** Optional stable unique key / Необязательный стабильный уникальный ключ */
  key?: string
  /** KPI metric title / Название метрики KPI */
  label: string
  /** Current actual numeric value / Текущее фактическое значение */
  value: number
  /** Target / goal benchmark value / Целевое (плановое) значение */
  target?: number
  /** Optional explicit scale maximum / Необязательный явный максимум шкалы */
  max?: number
  /** Optional formatted actual value override / Необязательная отформатированная подпись фактического значения */
  valueLabel?: string
  /** Optional formatted target value override / Необязательная отформатированная подпись цели */
  targetLabel?: string
  /** Optional qualitative threshold ranges (ascending upper bounds, e.g. [50, 80, 100]) / Необязательные фоновые зоны порогов */
  ranges?: readonly number[]
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
}

/** Input array for ChartBulletSimple / Входной массив данных для ChartBulletSimple */
export type ChartBulletSimpleList = readonly ChartBulletSimpleItem[]

/** Normalized qualitative background range band / Нормализованная фоновая зона порога */
export type ChartBulletSimpleRange = {
  /** Unique band key / Уникальный ключ зоны */
  key: string
  /** CSS percentage width / Процентная ширина зоны */
  widthPercent: `${number}%`
  /** Tonal opacity factor / Коэффициент прозрачности зоны */
  opacity: string
}

/** Normalized KPI bullet row with computed percentages / Нормализованная строка KPI-индикатора с процентами */
export type ChartBulletSimpleEntry = {
  /** Unique row key / Уникальный ключ строки */
  key: string
  /** Zero-based row index / Индекс строки с нуля */
  index: number
  /** KPI metric title / Название метрики KPI */
  label: string
  /** Actual numeric value / Фактическое значение */
  value: number
  /** Target benchmark value / Целевое значение */
  target?: number
  /** Resolved maximum scale value / Итоговый максимум шкалы */
  scaleMax: number
  /** Formatted actual value / Отформатированное фактическое значение */
  formattedValue: string
  /** Formatted target value / Отформатированное целевое значение */
  formattedTarget?: string
  /** Completion percentage relative to target (or scaleMax when target is omitted) / Процент выполнения цели */
  completionPercent: number
  /** Formatted completion percentage string / Отформатированный процент выполнения */
  completionLabel: string
  /** CSS percentage width of the actual bar / Процентная ширина полосы фактического значения */
  barWidthPercent: `${number}%`
  /** CSS percentage inline-start offset of the target marker / Позиция маркера цели в процентах */
  targetPositionPercent?: `${number}%`
  /** Whether actual value meets or exceeds target / Достигнута ли цель */
  isAchieved: boolean
  /** Optional qualitative background range bands / Опциональные фоновые зоны порогов */
  ranges: readonly ChartBulletSimpleRange[]
  /** Optional design-system palette name / Необязательная палитра */
  palette?: string
}

/** Component registration map for embedding ChartBulletSimple / Карта регистрации для встраивания ChartBulletSimple */
export type ChartBulletSimpleComponentInclude = {
  /** ChartBulletSimple component reference / Ссылка на компонент ChartBulletSimple */
  chartBulletSimple?: object
}

/** Props inclusion contract for parents forwarding ChartBulletSimple attributes / Контракт свойств для родителей, передающих атрибуты ChartBulletSimple */
export type ChartBulletSimplePropsInclude<
  ChartBulletSimple extends ChartBulletSimplePropsBasic = ChartBulletSimplePropsBasic
> = {
  /** Additional attributes forwarded to ChartBulletSimple / Дополнительные атрибуты, передаваемые в ChartBulletSimple */
  chartBulletSimpleAttrs?: ConstrBind<ChartBulletSimple>
}
