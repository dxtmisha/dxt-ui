import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type {
  ChartRadarSimpleAxis,
  ChartRadarSimpleSeries
} from './basicTypes'

/** ChartRadarSimple design token properties / Свойства дизайн-токенов ChartRadarSimple */
type ChartRadarSimplePropsToken = {
  // :type [!] System label / Системная метка
  gridShape?: 'polygon' | 'circle'
  areaStyle?: 'tinted' | 'soft' | 'none'
  legendPosition?: 'bottom' | 'right'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartRadarSimple component / Базовые свойства компонента ChartRadarSimple */
export type ChartRadarSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Polar axes definitions (minimum 3 axes) / Определения полярных осей (минимум 3 оси) */
    axes?: readonly ChartRadarSimpleAxis[]
    /** Radar polygon series list / Список серий многоугольников радара */
    data?: readonly ChartRadarSimpleSeries[]
    /** Optional global maximum value across axes (auto-calculated if omitted) / Глобальный максимум шкалы (вычисляется автоматически, если не задан) */
    max?: number
    /** Number of concentric web grid levels / Количество концентрических колец сетки */
    levels?: number
    /** Palette sequence cycled for series omitting `palette` / Последовательность палитр для серий без `palette` */
    palettes?: readonly string[]
    /** Render circular vertex markers on series corners / Отображать круглые маркеры в вершинах */
    showPoints?: boolean
    /** Render interactive series legend / Отображать интерактивную легенду серий */
    showLegend?: boolean
    /** Controlled active series index / Управляемый индекс активной серии */
    activeIndex?: number
    /** Enable hover, keyboard focus, and click selection / Включить интерактивность */
    interactive?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartRadarSimpleProps = ChartRadarSimplePropsBasic & ChartRadarSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartRadarSimple = {
  levels: 4,
  showPoints: true,
  showLegend: true,
  interactive: true,
  ...{
    // :default [!] System label / Системная метка
    gridShape: 'polygon',
    areaStyle: 'tinted',
    legendPosition: 'bottom',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
