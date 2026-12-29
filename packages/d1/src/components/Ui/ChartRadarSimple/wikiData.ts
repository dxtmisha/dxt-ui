import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'activeIndex', type: 'number' },
  { name: 'adaptive', type: 'string', option: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'areaStyle', type: 'string', option: ['tinted', 'soft', 'none'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'axes', type: 'readonly ChartRadarSimpleAxis[]' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'container', type: 'string', option: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'data', type: 'readonly ChartRadarSimpleSeries[]' },
  { name: 'gridShape', type: 'string', option: ['polygon', 'circle'] },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'legendPosition', type: 'string', option: ['bottom', 'right'] },
  { name: 'levels', type: 'number' },
  { name: 'max', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'palettes', type: 'readonly string[]' },
  { name: 'showLegend', type: 'boolean' },
  { name: 'showPoints', type: 'boolean' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'empty', description: `Custom empty state slot / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'legend', description: `Custom legend slot / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(ChartRadarSimpleLegendSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `Fired when a radar series polygon or legend item is selected / Вызывается при выборе серии радара или пункта легенды`, properties: [{ name: 'series', type: 'ChartRadarSimpleSeriesGeometry' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartRadarSimpleWikiData: WikiDataItem = {
  component: 'ChartRadarSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
