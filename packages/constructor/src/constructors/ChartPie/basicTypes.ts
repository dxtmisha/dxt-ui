import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartPiePropsBasic } from './props'

/** Raw input item for ChartPie / Исходный элемент данных для ChartPie */
export type ChartPieItem = {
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

/** Input array for ChartPie / Входной массив данных для ChartPie */
export type ChartPieList = readonly ChartPieItem[]

/** Computed SVG slice descriptor for ChartPie / Вычисленное описание SVG-сегмента ChartPie */
export type ChartPieSlice = {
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

/** Scoped props passed to the ChartPie `#center` slot / Пропсы слота `#center` в ChartPie */
export type ChartPieCenterSlotProps = {
  /** Currently hovered or focused slice / Текущий активный сегмент */
  activeSlice?: ChartPieSlice
  /** Total sum of all positive slice values / Общая сумма всех положительных значений */
  total: number
  /** Locale-formatted total sum / Отформатированная общая сумма */
  formattedTotal: string
}

/** Scoped props passed to the ChartPie `#legend` slot / Пропсы слота `#legend` в ChartPie */
export type ChartPieLegendSlotProps = {
  /** Computed slice descriptors / Вычисленные сегменты */
  slices: readonly ChartPieSlice[]
  /** Currently active slice index / Индекс текущего активного сегмента */
  activeIndex: number | undefined
  /** Selects a slice by index / Выбирает сегмент по индексу */
  selectSlice: (index: number) => void
}

/** Component registration map for embedding ChartPie / Карта регистрации для встраивания ChartPie */
export type ChartPieComponentInclude = {
  /** ChartPie component reference / Ссылка на компонент ChartPie */
  chartPie?: object
}

/** Props inclusion contract for parents forwarding ChartPie attributes / Контракт свойств для родителей, передающих атрибуты ChartPie */
export type ChartPiePropsInclude<
  ChartPie extends ChartPiePropsBasic = ChartPiePropsBasic
> = {
  /** Additional attributes forwarded to ChartPie / Дополнительные атрибуты, передаваемые в ChartPie */
  chartPieAttrs?: ConstrBind<ChartPie>
}
