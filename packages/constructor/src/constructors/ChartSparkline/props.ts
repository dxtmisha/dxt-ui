import type { TextChartPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartSparklineList } from './basicTypes'

/** ChartSparkline design token properties / Свойства дизайн-токенов ChartSparkline */
type ChartSparklinePropsToken = {
  // :type [!] System label / Системная метка
  variant?: 'line' | 'area' | 'bar'
  curve?: 'smooth' | 'linear' | 'step'
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  size?: 'sm' | 'md' | 'lg'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSparkline component / Базовые свойства компонента ChartSparkline */
export type ChartSparklinePropsBasic = SkeletonPropsInclude
  & TextChartPropsInclude
  & {
  /** Sequence of numbers or structured points / Последовательность чисел или объектов точек */
    data?: ChartSparklineList
    /** Explicit lower value bound / Явная нижняя граница значений */
    min?: number
    /** Explicit upper value bound / Явная верхняя граница значений */
    max?: number
    /** Highlight the final data point on line/area variants / Выделять последнюю точку в режимах line/area */
    showEndPoint?: boolean
    /** Highlight minimum and maximum points on line/area variants / Выделять минимальную и максимальную точки в режимах line/area */
    showMinMax?: boolean
    /** Internal SVG coordinate width / Внутренняя ширина системы координат SVG */
    width?: number
    /** Internal SVG coordinate height / Внутренняя высота системы координат SVG */
    height?: number
    /** Design-system palette name / Название палитры дизайн-системы */
    palette?: string
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSparklineProps = ChartSparklinePropsBasic & ChartSparklinePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSparkline = {
  showEndPoint: true,
  showMinMax: false,
  width: 120,
  height: 36,
  ...{
    // :default [!] System label / Системная метка
    variant: 'line',
    curve: 'smooth',
    lineStyle: 'solid',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
