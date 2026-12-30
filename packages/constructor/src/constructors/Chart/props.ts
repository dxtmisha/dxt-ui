import type { ConstrItem } from '@dxtmisha/functional'

import type {
  ChartDataList,
  ChartLineStyle,
  ChartScalePropsInclude,
  ChartSeriesList,
  ChartSeriesType,
  ChartVisibilityAxis,
  ChartVisibilityMode
} from '../../types/chartTypes'
import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { ChartAxisPropsBasic, ChartAxisPropsInclude } from '../ChartAxis'
import type { ChartGridPropsBasic, ChartGridPropsInclude } from '../ChartGrid'
import type { ChartLegendPropsBasic, ChartLegendPropsInclude } from '../ChartLegend'
import type { ChartReferenceLinePropsBasic, ChartReferenceLinePropsInclude } from '../ChartReferenceLine'
import type { ChartSeriesBarPropsBasic, ChartSeriesBarPropsInclude } from '../ChartSeriesBar'
import type { ChartSeriesBoxplotPropsBasic, ChartSeriesBoxplotPropsInclude } from '../ChartSeriesBoxplot'
import type { ChartSeriesCandlestickPropsBasic, ChartSeriesCandlestickPropsInclude } from '../ChartSeriesCandlestick'
import type { ChartSeriesHeatmapPropsBasic, ChartSeriesHeatmapPropsInclude } from '../ChartSeriesHeatmap'
import type { ChartSeriesLinePropsBasic, ChartSeriesLinePropsInclude } from '../ChartSeriesLine'
import type { ChartSeriesLollipopPropsBasic, ChartSeriesLollipopPropsInclude } from '../ChartSeriesLollipop'
import type { ChartSeriesRangePropsBasic, ChartSeriesRangePropsInclude } from '../ChartSeriesRange'
import type { ChartSeriesScatterPropsBasic, ChartSeriesScatterPropsInclude } from '../ChartSeriesScatter'
import type { ChartSeriesWaterfallPropsBasic, ChartSeriesWaterfallPropsInclude } from '../ChartSeriesWaterfall'
import type { ChartTooltipPropsBasic, ChartTooltipPropsInclude } from '../ChartTooltip'
import type { SkeletonPropsInclude } from '../Skeleton'

/** Chart design token properties / Свойства дизайн-токенов Chart */
type ChartPropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  disabled?: boolean
  auto?: boolean
  axisVisibility?: 'all' | 'x' | 'y' | 'none'
  // :type [!] System label / Системная метка
}

/** Basic properties of the master Chart component / Базовые свойства главного компонента Chart */
export type ChartPropsBasic<
  ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic,
  ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic,
  ChartLegend extends ChartLegendPropsBasic = ChartLegendPropsBasic,
  ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic,
  ChartSeriesBar extends ChartSeriesBarPropsBasic = ChartSeriesBarPropsBasic,
  ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic,
  ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic,
  ChartSeriesScatter extends ChartSeriesScatterPropsBasic = ChartSeriesScatterPropsBasic,
  ChartSeriesRange extends ChartSeriesRangePropsBasic = ChartSeriesRangePropsBasic,
  ChartSeriesHeatmap extends ChartSeriesHeatmapPropsBasic = ChartSeriesHeatmapPropsBasic,
  ChartSeriesLollipop extends ChartSeriesLollipopPropsBasic = ChartSeriesLollipopPropsBasic,
  ChartSeriesCandlestick extends ChartSeriesCandlestickPropsBasic = ChartSeriesCandlestickPropsBasic,
  ChartSeriesBoxplot extends ChartSeriesBoxplotPropsBasic = ChartSeriesBoxplotPropsBasic,
  ChartSeriesWaterfall extends ChartSeriesWaterfallPropsBasic = ChartSeriesWaterfallPropsBasic
> = ChartScalePropsInclude
  & ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & ChartAxisPropsInclude<ChartAxis>
  & ChartGridPropsInclude<ChartGrid>
  & ChartLegendPropsInclude<ChartLegend>
  & ChartReferenceLinePropsInclude<ChartReferenceLine>
  & ChartSeriesBarPropsInclude<ChartSeriesBar>
  & ChartSeriesBoxplotPropsInclude<ChartSeriesBoxplot>
  & ChartSeriesCandlestickPropsInclude<ChartSeriesCandlestick>
  & ChartSeriesHeatmapPropsInclude<ChartSeriesHeatmap>
  & ChartSeriesLinePropsInclude<ChartSeriesLine>
  & ChartSeriesLollipopPropsInclude<ChartSeriesLollipop>
  & ChartSeriesRangePropsInclude<ChartSeriesRange>
  & ChartSeriesScatterPropsInclude<ChartSeriesScatter>
  & ChartSeriesWaterfallPropsInclude<ChartSeriesWaterfall>
  & ChartTooltipPropsInclude<ChartTooltip>
  & {
    /** Default series type when rendering raw ChartDataList / Тип серии по умолчанию */
    type?: ChartSeriesType
    /** Raw point list or multi-series list / Сырой список точек или список серий */
    data?: ChartDataList | ChartSeriesList
    /** Grid line visibility across X and Y axes / Видимость линий сетки по осям X и Y */
    gridVisibility?: ChartVisibilityAxis
    /** Show bottom baseline border / Показывать нижнюю базовую линию */
    showBaseline?: boolean
    /** Grid line stroke style / Стиль линий сетки */
    gridLineStyle?: ChartLineStyle
    /** Display legend below the chart / Отображать легенду под графиком */
    showLegend?: boolean
    /** Default point visibility mode for child series / Режим отображения точек по умолчанию */
    pointVisibility?: ChartVisibilityMode
    /** Default label visibility mode for child series / Режим отображения подписей по умолчанию */
    labelVisibility?: ChartVisibilityMode
    /** Enable interactive hover/focus tooltip / Включить интерактивную подсказку */
    showTooltip?: boolean
    /** Aggregate sibling series points in a single tooltip / Группировать соседние серии в одной подсказке */
    groupTooltip?: boolean
    /** Point count threshold triggering dense label hiding / Порог количества точек для плотного режима */
    denseThreshold?: number
    /** Minimum spacing in pixels before overlapping labels hide / Минимальный зазор в пикселях при скрытии пересекающихся подписей */
    labelCollisionGap?: number
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
    /** Extra attributes forwarded to all data-driven series components / Дополнительные атрибуты для всех серий */
    seriesAttrs?: ConstrItem
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartProps = ChartPropsBasic & ChartPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChart = {
  direction: 'x',
  gridVisibility: 'all',
  gridLineStyle: 'solid',
  showBaseline: true,
  resolution: 2,
  denseThreshold: 12,
  labelCollisionGap: 2,
  tickCountX: 4,
  tickCountY: 4,
  tickRounding: 0.1,
  paddingX: 4,
  paddingY: 0,
  paddingTop: 4,
  showTooltip: true,
  groupTooltip: true,
  type: 'line',
  ...{
    // :default [!] System label / Системная метка
    axisVisibility: 'all'
    // :default [!] System label / Системная метка
  }
}
