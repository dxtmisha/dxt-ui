import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartCoordinateItem } from '../../types/chartTypes'
import type { ChartSeriesBarPropsBasic } from './props'

/** Computed geometry and state metadata for a single rendered bar / Геометрия и состояние одного столбца */
export type ChartSeriesBarItem = {
  /** Owning series name / Имя серии-владельца */
  name: string
  /** Stable unique bar identifier / Стабильный уникальный идентификатор столбца */
  id: string
  /** Source transformed coordinate point / Исходная преобразованная точка координат */
  item: ChartCoordinateItem
  /** CSS percentage X coordinate / Процентная координата X */
  x: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  y: `${number}%`
  /** Numeric bar value along primary axis / Числовое значение столбца по основной оси */
  value: number
  /** CSS percentage bar length along primary axis / Процентная длина столбца */
  size: `${number}%`
  /** Numeric bar length percentage / Числовая процентная длина столбца */
  sizeNumber: number
  /** Clipping inset in pixels for overlaid bars / Величина обрезки в пикселях для накладывающихся столбцов */
  clip: number
  /** Whether bar starts the group stack / Является ли столбец началом группы */
  isStart: boolean
  /** Whether bar ends the group stack / Является ли столбец концом группы */
  isEnd: boolean
  /** Whether bar represents a [min, max] range / Представляет ли столбец диапазон [min, max] */
  isMinMax: boolean
  /** Whether bar represents a negative value / Представляет ли столбец отрицательное значение */
  isNegative: boolean
  /** Whether bar is currently focused / Находится ли столбец в фокусе */
  isFocus: boolean
}

/** Array of computed bar items / Массив вычисленных столбцов */
export type ChartSeriesBarList = ChartSeriesBarItem[]

/** Trapezoid connector polygon metadata between adjacent bars / Метаданные соединительной трапеции между соседними столбцами */
export type ChartSeriesBarConnectorItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Full canvas polygon points / Точки полигона всей области */
  points: string
  /** CSS clip-path polygon / Полигон CSS clip-path */
  clip: string
  /** Whether connector belongs to starting bar / Относится ли соединитель к начальному столбцу */
  isStart: boolean
  /** Whether connector belongs to ending bar / Относится ли соединитель к конечному столбцу */
  isEnd: boolean
}

/** Computed value label metadata for a bar / Метаданные подписи значения столбца */
export type ChartSeriesBarLabelItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Formatted label text / Текст подписи */
  label: string
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Whether value is negative / Является ли значение отрицательным */
  isNegative: boolean
  /** Whether label is an edge priority label / Является ли подпись приоритетной краевой */
  priority: boolean
  /** Whether label is visible under labelVisibility mode / Видима ли подпись согласно режиму labelVisibility */
  isVisible: boolean
  /** Optional individual bar label palette override / Необязательная индивидуальная палитра подписи столбца */
  palette?: string
}

/** Component registry inclusion contract for ChartSeriesBar / Контракт подключения компонента ChartSeriesBar */
export type ChartSeriesBarComponentInclude = {
  /** ChartSeriesBar component / Компонент столбчатой диаграммы ChartSeriesBar */
  chartSeriesBar?: object
}

/** Properties inclusion contract for ChartSeriesBar / Контракт свойств для включения ChartSeriesBar */
export type ChartSeriesBarPropsInclude<
  ChartSeriesBar extends ChartSeriesBarPropsBasic = ChartSeriesBarPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesBar / Дополнительные атрибуты для ChartSeriesBar */
  chartSeriesBarAttrs?: ConstrBind<ChartSeriesBar>
}
