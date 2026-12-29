import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartPieSimpleList } from './basicTypes'

/** ChartPieSimple design token properties / Свойства дизайн-токенов ChartPieSimple */
type ChartPieSimplePropsToken = {
  // :type [!] System label / Системная метка
  donut?: boolean
  legendPosition?: 'bottom' | 'right'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartPieSimple component / Базовые свойства компонента ChartPieSimple */
export type ChartPieSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Slice items to display / Элементы сегментов для отображения */
    data?: ChartPieSimpleList
    /** Optional palette sequence cycled for slices omitting `palette` / Последовательность палитр для сегментов без `palette` */
    palettes?: readonly string[]
    /** Donut inner radius ratio in [0..0.85] (applied when `donut` is true) / Коэффициент внутреннего радиуса кольца в [0..0.85] при `donut: true` */
    innerRadius?: number
    /** Angular gap in degrees between adjacent slices / Угловой зазор в градусах между соседними сегментами */
    padAngle?: number
    /** Starting angle in degrees (-90 starts at 12 o'clock) / Начальный угол в градусах (-90 соответствует 12 часам) */
    startAngle?: number
    /** Display built-in interactive legend / Отображать встроенную интерактивную легенду */
    showLegend?: boolean
    /** Show share percentage alongside values in legend and center / Показывать долю в процентах рядом со значениями */
    showPercent?: boolean
    /** Secondary label displayed in donut center beneath the total / Вторичная подпись в центре кольца под итогом */
    centerLabel?: string
    /** Explicit primary value override in donut center / Явное переопределение основного значения в центре кольца */
    centerValue?: string | number
    /** Controlled active slice index / Управляемый индекс активного сегмента */
    activeIndex?: number
    /** Enable pointer and keyboard slice highlighting and selection / Включить интерактивное выделение и выбор сегментов */
    interactive?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartPieSimpleProps = ChartPieSimplePropsBasic & ChartPieSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartPieSimple = {
  innerRadius: 0.62,
  padAngle: 1.5,
  startAngle: -90,
  showLegend: true,
  showPercent: true,
  interactive: true,
  ...{
    // :default [!] System label / Системная метка
    legendPosition: 'right',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
