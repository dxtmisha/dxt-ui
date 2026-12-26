import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'chartAxisAttrs', type: 'ConstrBind<ChartAxisPropsBasic>' },
  { name: 'chartBarAttrs', type: 'ConstrBind<ChartBarPropsBasic>' },
  { name: 'chartGridAttrs', type: 'ConstrBind<ChartGridPropsBasic>' },
  { name: 'chartGuidelineAttrs', type: 'ConstrBind<ChartGuidelinePropsBasic>' },
  { name: 'chartLegendAttrs', type: 'ConstrBind<ChartLegendPropsBasic>' },
  { name: 'chartLineAttrs', type: 'ConstrBind<ChartLinePropsBasic>' },
  { name: 'chartTooltipAttrs', type: 'ConstrBind<ChartTooltipPropsBasic>' },
  { name: 'compact', type: 'boolean' },
  { name: 'dasharray', type: 'boolean' },
  { name: 'data', type: 'ChartDataList | ChartSeriesList' },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'directionLabel', type: 'string', option: ['all', 'x', 'y', 'none'] },
  { name: 'directionLine', type: 'string', option: ['all', 'x', 'y', 'none'] },
  { name: 'directionLineLower', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'factor', type: 'number' },
  { name: 'gridLine', type: 'ChartGridLineList' },
  { name: 'groupTooltip', type: 'boolean' },
  { name: 'height', type: 'number' },
  { name: 'hideShift', type: 'number' },
  { name: 'isSumX', type: 'boolean' },
  { name: 'isSumY', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrItem' },
  { name: 'legend', type: 'boolean' },
  { name: 'lineX', type: 'number' },
  { name: 'lineY', type: 'number' },
  { name: 'maxValueX', type: 'number' },
  { name: 'maxValueY', type: 'number' },
  { name: 'minValueX', type: 'number' },
  { name: 'minValueY', type: 'number' },
  { name: 'overcrowded', type: 'number' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'showItemLabel', type: 'string', option: ['all', 'none', 'edge', 'start', 'end'] },
  { name: 'showItemPoint', type: 'string', option: ['all', 'none', 'edge', 'start', 'end'] },
  { name: 'showTooltip', type: 'boolean' },
  { name: 'type', type: 'string', option: ['bar', 'guideline', 'line'] },
  { name: 'width', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'axisX', description: `Custom X-axis slot / Пользовательский слот оси X`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'axisY', description: `Custom Y-axis slot / Пользовательский слот оси Y`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'default', description: `Custom series and overlays placed inside the chart canvas / Пользовательские серии и слои внутри области графика`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'grid', description: `Custom grid layer slot / Пользовательский слот слоя сетки`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'legend', description: `Custom legend slot / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'tooltip', description: `Custom tooltip slot / Пользовательский слот подсказки`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'focus', description: `Fired when active focus point changes / Вызывается при изменении активной точки фокуса`, properties: [{ name: 'item', type: 'ChartFocusItem | undefined' }] },
  { name: 'legendSelect', description: `Fired when a legend item is selected / Вызывается при выборе элемента легенды`, properties: [{ name: 'item', type: 'ChartLegendItem' }] }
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
