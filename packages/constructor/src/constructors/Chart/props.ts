import type { ConstrItem } from '@dxtmisha/functional'

import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartSeriesList,
  ChartSeriesType,
  ChartShowMode,
  ChartVisibilityAxis
} from '../../types/chartTypes'
import type { ChartAxisPropsBasic, ChartAxisPropsInclude } from '../ChartAxis'
import type { ChartGridPropsBasic, ChartGridPropsInclude } from '../ChartGrid'
import type { ChartLegendPropsBasic, ChartLegendPropsInclude } from '../ChartLegend'
import type { ChartReferenceLinePropsBasic, ChartReferenceLinePropsInclude } from '../ChartReferenceLine'
import type { ChartSeriesBarPropsBasic, ChartSeriesBarPropsInclude } from '../ChartSeriesBar'
import type { ChartSeriesLinePropsBasic, ChartSeriesLinePropsInclude } from '../ChartSeriesLine'
import type { ChartTooltipPropsBasic, ChartTooltipPropsInclude } from '../ChartTooltip'

/** Chart design token properties / Свойства дизайн-токенов Chart */
type ChartPropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  disabled?: boolean
  directionLabel?: 'all' | 'x' | 'y' | 'none'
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
  ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic
> = ChartScalePropsInclude
  & Omit<ChartAxisPropsInclude<ChartAxis>, 'axis'>
  & ChartGridPropsInclude<ChartGrid>
  & ChartLegendPropsInclude<ChartLegend>
  & ChartReferenceLinePropsInclude<ChartReferenceLine>
  & ChartSeriesBarPropsInclude<ChartSeriesBar>
  & ChartSeriesLinePropsInclude<ChartSeriesLine>
  & ChartTooltipPropsInclude<ChartTooltip>
  & {
    /** Default series type when rendering raw ChartDataList / Тип серии по умолчанию */
    type?: ChartSeriesType
    /** Raw point list or multi-series list / Сырой список точек или список серий */
    data?: ChartDataList | ChartSeriesList
    /** Grid line visibility across X and Y axes / Видимость линий сетки по осям X и Y */
    directionLine?: ChartVisibilityAxis
    /** Show bottom baseline border / Показывать нижнюю базовую линию */
    directionLineLower?: boolean
    /** Render dashed grid lines / Рисовать пунктирные линии сетки */
    dasharray?: boolean
    /** Display legend below the chart / Отображать легенду под графиком */
    legend?: boolean
    /** Default point visibility mode for child series / Режим отображения точек по умолчанию */
    showItemPoint?: ChartShowMode
    /** Default label visibility mode for child series / Режим отображения подписей по умолчанию */
    showItemLabel?: ChartShowMode
    /** Enable interactive hover/focus tooltip / Включить интерактивную подсказку */
    showTooltip?: boolean
    /** Aggregate sibling series points in a single tooltip / Группировать соседние серии в одной подсказке */
    groupTooltip?: boolean
    /** Point count threshold triggering overcrowded label hiding / Порог количества точек для режима переполнения */
    overcrowded?: number
    /** Minimum spacing in pixels before overlapping labels hide / Минимальный зазор в пикселях при скрытии пересекающихся подписей */
    hideShift?: number
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
    /** Extra attributes forwarded to all data-driven series components / Дополнительные атрибуты для всех серий */
    itemAttrs?: ConstrItem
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
  directionLine: 'all',
  directionLineLower: true,
  factor: 2,
  overcrowded: 12,
  hideShift: 2,
  lineX: 4,
  lineY: 4,
  paddingX: 4,
  paddingY: 0,
  paddingTop: 4,
  showTooltip: true,
  groupTooltip: true,
  type: 'line',
  ...{
    // :default [!] System label / Системная метка
    directionLabel: 'all'
    // :default [!] System label / Системная метка
  }
}
