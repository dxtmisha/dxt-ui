import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartPieSimplePropsBasic } from './props'

/** Raw input item for ChartPieSimple / Исходный элемент данных для ChartPieSimple */
export type ChartPieSimpleItem = {
  /** Optional stable unique key / Необязательный стабильный уникальный ключ */
  key?: string
  /** Slice category label / Подпись категории сегмента */
  label: string
  /** Positive numeric value / Положительное числовое значение */
  value: number
  /** Optional formatted value override / Необязательная отформатированная подпись значения */
  valueLabel?: string
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
}

/** Input array for ChartPieSimple / Входной массив данных для ChartPieSimple */
export type ChartPieSimpleList = readonly ChartPieSimpleItem[]

/** Computed SVG slice descriptor for ChartPieSimple / Вычисленное описание SVG-сегмента ChartPieSimple */
export type ChartPieSimpleSlice = {
  /** Unique slice key / Уникальный ключ сегмента */
  key: string
  /** Zero-based slice index / Индекс сегмента с нуля */
  index: number
  /** Category label / Подпись категории */
  label: string
  /** Positive numeric value / Положительное числовое значение */
  value: number
  /** Formatted numeric value string / Отформатированная строка значения */
  formattedValue: string
  /** Share of total in [0..100] / Доля от суммы в [0..100] */
  percent: number
  /** Formatted percentage label / Отформатированная подпись процента */
  percentLabel: string
  /** Resolved palette name / Итоговое название палитры */
  palette?: string
  /** SVG arc path string (`d`) / Строка SVG-пути дуги (`d`) */
  path: string
  /** Horizontal unit vector along slice bisector / Горизонтальный единичный вектор биссектрисы сегмента */
  offsetX: number
  /** Vertical unit vector along slice bisector / Вертикальный единичный вектор биссектрисы сегмента */
  offsetY: number
  /** Optional tonal opacity fallback when no palette is supplied / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
}

/** Scoped props passed to the ChartPieSimple `#center` slot / Пропсы слота `#center` в ChartPieSimple */
export type ChartPieSimpleCenterSlotProps = {
  /** Currently hovered or focused slice / Текущий активный сегмент */
  activeSlice?: ChartPieSimpleSlice
  /** Total sum of all positive slice values / Общая сумма всех положительных значений */
  total: number
  /** Locale-formatted total sum / Отформатированная общая сумма */
  formattedTotal: string
}

/** Scoped props passed to the ChartPieSimple `#legend` slot / Пропсы слота `#legend` в ChartPieSimple */
export type ChartPieSimpleLegendSlotProps = {
  /** Computed slice descriptors / Вычисленные сегменты */
  slices: readonly ChartPieSimpleSlice[]
  /** Currently active slice index / Индекс текущего активного сегмента */
  activeIndex: number | undefined
  /** Selects a slice by index / Выбирает сегмент по индексу */
  selectSlice: (index: number) => void
}

/** Component registration map for embedding ChartPieSimple / Карта регистрации для встраивания ChartPieSimple */
export type ChartPieSimpleComponentInclude = {
  /** ChartPieSimple component reference / Ссылка на компонент ChartPieSimple */
  chartPieSimple?: object
}

/** Props inclusion contract for parents forwarding ChartPieSimple attributes / Контракт свойств для родителей, передающих атрибуты ChartPieSimple */
export type ChartPieSimplePropsInclude<
  ChartPieSimple extends ChartPieSimplePropsBasic = ChartPieSimplePropsBasic
> = {
  /** Additional attributes forwarded to ChartPieSimple / Дополнительные атрибуты, передаваемые в ChartPieSimple */
  chartPieSimpleAttrs?: ConstrBind<ChartPieSimple>
}
