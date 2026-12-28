import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartSparklinePropsBasic } from './props'

/** Sparkline visualization variant / Вариант отображения спарклайна */
export type ChartSparklineVariant = 'line' | 'area' | 'bar'

/** Sparkline curve interpolation mode / Режим интерполяции кривой спарклайна */
export type ChartSparklineCurve = 'smooth' | 'linear' | 'step'

/** Sparkline structured point entry / Структурированная точка данных спарклайна */
export type ChartSparklinePoint = {
  /** Numeric point value / Числовое значение точки */
  value: number
  /** Optional point label / Необязательная подпись точки */
  label?: string
  /** Optional per-bar palette name / Необязательная палитра для отдельного столбца */
  palette?: string
}

/** Single sparkline input entry (plain number or structured point) / Элемент входных данных спарклайна (число или объект) */
export type ChartSparklineValue = number | ChartSparklinePoint

/** Input array for ChartSparkline / Входной массив данных для ChartSparkline */
export type ChartSparklineList = readonly ChartSparklineValue[]

/** Normalized sparkline data point with viewBox coordinates and flags / Нормализованная точка спарклайна с координатами и флагами */
export type ChartSparklineItem = {
  /** Unique item key / Уникальный ключ элемента */
  key: string
  /** Zero-based item index / Индекс элемента с нуля */
  index: number
  /** Finite numeric value / Конечное числовое значение */
  value: number
  /** Optional point label / Необязательная подпись точки */
  label?: string
  /** Optional palette override / Необязательная палитра элемента */
  palette?: string
  /** SVG viewBox X coordinate / Координата X в viewBox */
  x: number
  /** SVG viewBox Y coordinate / Координата Y в viewBox */
  y: number
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Bar height percentage for bar variant / Высота столбца в процентах для столбчатого режима */
  barHeightPercent: `${number}%`
  /** Whether this point holds the minimum value / Является ли точка минимумом */
  isMin: boolean
  /** Whether this point holds the maximum value / Является ли точка максимумом */
  isMax: boolean
  /** Whether this point is the final entry / Является ли точка последней */
  isLast: boolean
}

/** Component registration map for embedding ChartSparkline / Карта регистрации для встраивания ChartSparkline */
export type ChartSparklineComponentInclude = {
  /** ChartSparkline component reference / Ссылка на компонент ChartSparkline */
  chartSparkline?: object
}

/** Props inclusion contract for parents forwarding ChartSparkline attributes / Контракт свойств для родителей, передающих атрибуты ChartSparkline */
export type ChartSparklinePropsInclude<
  ChartSparkline extends ChartSparklinePropsBasic = ChartSparklinePropsBasic
> = {
  /** Additional attributes forwarded to ChartSparkline / Дополнительные атрибуты, передаваемые в ChartSparkline */
  chartSparklineAttrs?: ConstrBind<ChartSparkline>
}
