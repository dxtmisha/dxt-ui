import { type ChartPropsBasic, defaultsChart } from '@dxtmisha/constructor/Chart'
import type { ChartAxisProps } from '../ChartAxis'
import type { ChartGridProps } from '../ChartGrid'
import type { ChartLegendProps } from '../ChartLegend'
import type { ChartReferenceLineProps } from '../ChartReferenceLine'
import type { ChartSeriesBarProps } from '../ChartSeriesBar'
import type { ChartSeriesBoxplotProps } from '../ChartSeriesBoxplot'
import type { ChartSeriesCandlestickProps } from '../ChartSeriesCandlestick'
import type { ChartSeriesHeatmapProps } from '../ChartSeriesHeatmap'
import type { ChartSeriesLineProps } from '../ChartSeriesLine'
import type { ChartSeriesLollipopProps } from '../ChartSeriesLollipop'
import type { ChartSeriesRangeProps } from '../ChartSeriesRange'
import type { ChartSeriesScatterProps } from '../ChartSeriesScatter'
import type { ChartSeriesWaterfallProps } from '../ChartSeriesWaterfall'
import type { ChartTooltipProps } from '../ChartTooltip'

export const propsValues = {
  // :values [!] System label / Системная метка
  axisVisibility: ['all', 'x', 'y', 'none'],
  size: ['sm', 'md', 'lg']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  disabled?: boolean
  auto?: boolean
  axisVisibility?: 'all' | 'x' | 'y' | 'none'
  size?: 'sm' | 'md' | 'lg'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartProps = ChartPropsBasic<
  ChartAxisProps,
  ChartGridProps,
  ChartLegendProps,
  ChartReferenceLineProps,
  ChartSeriesBarProps,
  ChartSeriesLineProps,
  ChartTooltipProps,
  ChartSeriesScatterProps,
  ChartSeriesRangeProps,
  ChartSeriesHeatmapProps,
  ChartSeriesLollipopProps,
  ChartSeriesCandlestickProps,
  ChartSeriesBoxplotProps,
  ChartSeriesWaterfallProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChart,
  ...{
    // :default [!] System label / Системная метка
    axisVisibility: 'all',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
