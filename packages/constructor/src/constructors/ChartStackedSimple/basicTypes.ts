import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartStackedSimplePropsBasic } from './props'

/** Raw input segment for ChartStackedSimple / Исходный сегмент данных для ChartStackedSimple */
export type ChartStackedSimpleItem = {
  /** Optional stable unique key / Необязательный стабильный уникальный ключ */
  key?: string
  /** Category display label / Отображаемая подпись категории */
  label: string
  /** Positive numeric value / Положительное числовое значение */
  value: number
  /** Optional formatted value override / Необязательная отформатированная подпись значения */
  valueLabel?: string
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
}

/** Input array for ChartStackedSimple / Входной массив данных для ChartStackedSimple */
export type ChartStackedSimpleList = readonly ChartStackedSimpleItem[]

/** Normalized proportional segment for ChartStackedSimple / Нормализованный пропорциональный сегмент для ChartStackedSimple */
export type ChartStackedSimpleSegment = {
  /** Unique segment key / Уникальный ключ сегмента */
  key: string
  /** Zero-based segment index / Индекс сегмента с нуля */
  index: number
  /** Category display label / Отображаемая подпись категории */
  label: string
  /** Positive numeric value / Положительное числовое значение */
  value: number
  /** Locale-formatted numeric value / Отформатированное числовое значение */
  formattedValue: string
  /** Percentage share in [0..100] / Процентная доля в [0..100] */
  percent: number
  /** CSS percentage width / Процентная ширина сегмента в CSS */
  widthPercent: `${number}%`
  /** Formatted percentage label / Отформатированная подпись процента */
  percentLabel: string
  /** Resolved palette name / Итоговое название палитры */
  palette?: string
  /** Fallback tonal opacity when no palette is supplied / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
}

/** Scoped props passed to the ChartStackedSimple `#legend` slot / Пропсы слота `#legend` в ChartStackedSimple */
export type ChartStackedSimpleLegendSlotProps = {
  /** Normalized proportional segments / Нормализованные пропорциональные сегменты */
  segments: readonly ChartStackedSimpleSegment[]
  /** Currently active segment index / Индекс текущего активного сегмента */
  activeIndex: number | undefined
  /** Selects a segment by index / Выбирает сегмент по индексу */
  selectSegment: (index: number) => void
}

/** Component registration map for embedding ChartStackedSimple / Карта регистрации для встраивания ChartStackedSimple */
export type ChartStackedSimpleComponentInclude = {
  /** ChartStackedSimple component reference / Ссылка на компонент ChartStackedSimple */
  chartStackedSimple?: object
}

/** Props inclusion contract for parents forwarding ChartStackedSimple attributes / Контракт свойств для родителей, передающих атрибуты ChartStackedSimple */
export type ChartStackedSimplePropsInclude<
  ChartStackedSimple extends ChartStackedSimplePropsBasic = ChartStackedSimplePropsBasic
> = {
  /** Additional attributes forwarded to ChartStackedSimple / Дополнительные атрибуты, передаваемые в ChartStackedSimple */
  chartStackedSimpleAttrs?: ConstrBind<ChartStackedSimple>
}
