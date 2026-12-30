import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'auto', type: 'boolean' },
  { name: 'axisVisibility', type: 'string', option: ['all', 'x', 'y', 'none'] },
  { name: 'chartAxisAttrs', type: 'ConstrBind<ChartAxisProps>' },
  { name: 'chartGridAttrs', type: 'ConstrBind<ChartGridProps>' },
  { name: 'chartLegendAttrs', type: 'ConstrBind<ChartLegendProps>' },
  { name: 'chartReferenceLineAttrs', type: 'ConstrBind<ChartReferenceLineProps>' },
  { name: 'chartSeriesBarAttrs', type: 'ConstrBind<ChartSeriesBarProps>' },
  { name: 'chartSeriesBoxplotAttrs', type: 'ConstrBind<ChartSeriesBoxplotProps>' },
  { name: 'chartSeriesCandlestickAttrs', type: 'ConstrBind<ChartSeriesCandlestickProps>' },
  { name: 'chartSeriesHeatmapAttrs', type: 'ConstrBind<ChartSeriesHeatmapProps>' },
  { name: 'chartSeriesLineAttrs', type: 'ConstrBind<ChartSeriesLineProps>' },
  { name: 'chartSeriesLollipopAttrs', type: 'ConstrBind<ChartSeriesLollipopProps>' },
  { name: 'chartSeriesRangeAttrs', type: 'ConstrBind<ChartSeriesRangeProps>' },
  { name: 'chartSeriesScatterAttrs', type: 'ConstrBind<ChartSeriesScatterProps>' },
  { name: 'chartSeriesWaterfallAttrs', type: 'ConstrBind<ChartSeriesWaterfallProps>' },
  { name: 'chartTooltipAttrs', type: 'ConstrBind<ChartTooltipPropsBasic>' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'compact', type: 'boolean' },
  { name: 'data', type: 'ChartDataList | ChartSeriesList' },
  { name: 'denseThreshold', type: 'number' },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'gridLines', type: 'ChartGridLineList' },
  { name: 'gridLineStyle', type: 'string', option: ['solid', 'dashed', 'dotted'] },
  { name: 'gridVisibility', type: 'string', option: ['all', 'x', 'y', 'none'] },
  { name: 'groupTooltip', type: 'boolean' },
  { name: 'height', type: 'number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'labelCollisionGap', type: 'number' },
  { name: 'labelVisibility', type: 'string', option: ['all', 'none', 'edge', 'start', 'end'] },
  { name: 'maxPoints', type: 'number' },
  { name: 'maxX', type: 'number' },
  { name: 'maxY', type: 'number' },
  { name: 'minX', type: 'number' },
  { name: 'minY', type: 'number' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'pointVisibility', type: 'string', option: ['all', 'none', 'edge', 'start', 'end'] },
  { name: 'resolution', type: 'number' },
  { name: 'seriesAttrs', type: 'ConstrItem' },
  { name: 'showBaseline', type: 'boolean' },
  { name: 'showLegend', type: 'boolean' },
  { name: 'showTooltip', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'stackedX', type: 'boolean' },
  { name: 'stackedY', type: 'boolean' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' },
  { name: 'tickCountX', type: 'number' },
  { name: 'tickCountY', type: 'number' },
  { name: 'tickRounding', type: 'number' },
  { name: 'type', type: 'string', option: ['bar', 'boxplot', 'candlestick', 'heatmap', 'line', 'lollipop', 'range', 'reference', 'scatter', 'waterfall'] },
  { name: 'width', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'axisX', description: `Custom X-axis slot / Пользовательский слот оси X`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'axisY', description: `Custom Y-axis slot / Пользовательский слот оси Y`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'default', description: `Custom series and overlays placed inside the chart canvas / Пользовательские серии и слои внутри области графика`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'empty', description: `Custom empty state slot rendered when all series have no data / Пользовательский слот пустого состояния при отсутствии данных`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'grid', description: `Custom grid layer slot / Пользовательский слот слоя сетки`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'legend', description: `Custom legend slot / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'tooltip', description: `Custom tooltip slot / Пользовательский слот подсказки`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'focusChange', description: `Fired when active focus point changes / Вызывается при изменении активной точки фокуса`, properties: [{ name: 'item', type: 'ChartFocusItem | undefined' }] },
  { name: 'legendSelect', description: `Fired when a legend item is selected / Вызывается при выборе элемента легенды`, properties: [{ name: 'item', type: 'ChartLegendItem' }] },
  { name: 'select', description: `Fired when a focused data point or bar is clicked or activated via Enter/Space / Вызывается при клике или активации (Enter/Space) точки или столбца`, properties: [{ name: 'item', type: 'ChartFocusItem' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartWikiData: WikiDataItem = {
  component: 'Chart',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
