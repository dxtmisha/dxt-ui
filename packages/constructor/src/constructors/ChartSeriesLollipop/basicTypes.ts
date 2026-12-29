import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesLollipopPropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesLollipop.
 *
 * Контракт подключения компонента ChartSeriesLollipop.
 */
export type ChartSeriesLollipopComponentInclude = {
  /** ChartSeriesLollipop sub-component / Подкомпонент ChartSeriesLollipop */
  chartSeriesLollipop?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesLollipop.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesLollipop.
 */
export type ChartSeriesLollipopPropsInclude<
  ChartSeriesLollipop extends ChartSeriesLollipopPropsBasic = ChartSeriesLollipopPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesLollipop / Дополнительные атрибуты для ChartSeriesLollipop */
  chartSeriesLollipopAttrs?: ConstrBind<ChartSeriesLollipop>
}

/** Computed geometry for a lollipop or dumbbell item / Вычисленная геометрия элемента lollipop или dumbbell */
export type ChartSeriesLollipopItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Stem start X in SVG units / Начало ножки X в единицах SVG */
  x1: number
  /** Stem start Y in SVG units / Начало ножки Y в единицах SVG */
  y1: number
  /** Stem end X in SVG units / Конец ножки X в единицах SVG */
  x2: number
  /** Stem end Y in SVG units / Конец ножки Y в единицах SVG */
  y2: number
  /** Primary endpoint horizontal CSS percentage / Процентная координата X основной точки */
  percentX: `${number}%`
  /** Primary endpoint vertical CSS percentage / Процентная координата Y основной точки */
  percentY: `${number}%`
  /** Start endpoint horizontal CSS percentage (dumbbell mode) / Процентная координата X начальной точки */
  percentStartX: `${number}%`
  /** Start endpoint vertical CSS percentage (dumbbell mode) / Процентная координата Y начальной точки */
  percentStartY: `${number}%`
  /** Whether a visible stem segment exists outside endpoint markers / Есть ли видимый отрезок ножки за пределами маркеров */
  hasStem: boolean
  /** Whether a second marker is drawn at the start coordinate (dumbbell range) / Рисовать ли второй маркер в начальной точке (режим dumbbell) */
  isDumbbell: boolean
  /** Whether the scalar vertical endpoint lies below baseline / Находится ли вертикальная скалярная точка ниже базовой линии */
  isNegative: boolean
  /** Marker diameter in CSS pixels / Диаметр маркера в пикселях CSS */
  sizePx: `${number}px`
  /** Formatted display value / Отформатированное значение */
  label: string
  /** Whether the item is currently focused / Находится ли элемент в фокусе */
  isFocus: boolean
  /** Explicit label visibility override / Явное переопределение видимости подписи */
  showLabel?: boolean
  /** Optional individual item palette override / Необязательная индивидуальная палитра элемента */
  palette?: string
}

/** Computed value label item for ChartSeriesLollipop / Вычисленная подпись значения для ChartSeriesLollipop */
export type ChartSeriesLollipopLabelItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Display label text / Текст подписи */
  label: string
  /** Horizontal CSS percentage / Процентная координата X */
  percentX: `${number}%`
  /** Vertical CSS percentage / Процентная координата Y */
  percentY: `${number}%`
  /** Marker diameter in CSS pixels for offset calculation / Диаметр маркера в пикселях CSS для расчёта отступа */
  sizePx: `${number}px`
  /** Whether label should be placed below a negative vertical endpoint / Размещать ли подпись ниже отрицательной вертикальной точки */
  isNegative: boolean
  /** Whether label has overlap priority / Имеет ли подпись приоритет при коллизиях */
  priority: boolean
  /** Optional individual item palette override / Необязательная индивидуальная палитра элемента */
  palette?: string
}
