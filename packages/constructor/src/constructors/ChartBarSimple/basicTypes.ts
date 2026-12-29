import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartBarSimplePropsBasic } from './props'

/** Raw data item accepted by ChartBarSimple / Исходный элемент данных для ChartBarSimple */
export type ChartBarSimpleItem = {
  /** Display category label / Подпись категории */
  label?: string
  /** Optional custom formatted value label / Необязательная пользовательская подпись значения */
  valueLabel?: string
  /** Numeric bar value / Числовое значение столбца */
  value: number
  /** Optional design-system palette name / Необязательное имя палитры дизайн-системы */
  palette?: string
}

/** Processed bar item enriched with computed percent size and formatted value / Обработанный элемент столбца с размером в процентах и форматом значения */
export type ChartBarSimpleFormattedItem = ChartBarSimpleItem & {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Formatted display value string / Отформатированная строка значения */
  formattedValue: string
  /** Relative bar size percentage string (height in vertical mode, width in horizontal mode) / Относительный размер столбца в процентах (высота в вертикальном режиме, ширина в горизонтальном) */
  percent: `${number}%`
  /** Whether item represents collapsed overflow items (+N) / Представляет ли элемент объединённый остаток (+N) */
  isOverflow: boolean
}

/** Array of raw ChartBarSimple items / Массив исходных элементов ChartBarSimple */
export type ChartBarSimpleList = readonly ChartBarSimpleItem[]

/** Component registry inclusion contract for ChartBarSimple / Контракт подключения компонента ChartBarSimple */
export type ChartBarSimpleComponentInclude = {
  /** ChartBarSimple component / Компонент упрощённой столбчатой диаграммы ChartBarSimple */
  chartBarSimple?: object
}

/** Properties inclusion contract for ChartBarSimple / Контракт свойств для включения ChartBarSimple */
export type ChartBarSimplePropsInclude<
  ChartBarSimple extends ChartBarSimplePropsBasic = ChartBarSimplePropsBasic
> = {
  /** Additional attributes passed to ChartBarSimple / Дополнительные атрибуты для ChartBarSimple */
  chartBarSimpleAttrs?: ConstrBind<ChartBarSimple>
}
