import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'activeIndex', type: 'number' },
  { name: 'adaptive', type: 'string', option: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'centerLabel', type: 'string' },
  { name: 'centerValue', type: 'string | number' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'container', type: 'string', option: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'data', type: 'ChartPieSimpleList' },
  { name: 'donut', type: 'boolean' },
  { name: 'innerRadius', type: 'number' },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'legendPosition', type: 'string', option: ['bottom', 'right'] },
  { name: 'padAngle', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'palettes', type: 'readonly string[]' },
  { name: 'showLegend', type: 'boolean' },
  { name: 'showPercent', type: 'boolean' },
  { name: 'startAngle', type: 'number' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'center', description: `Custom content rendered in the center of a donut chart / Пользовательский контент в центре кольцевой диаграммы`, properties: [{ name: 'props', type: '(ChartPieSimpleCenterSlotProps) | undefined' }] },
  { name: 'empty', description: `Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'legend', description: `Custom legend slot replacing the built-in legend / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(ChartPieSimpleLegendSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `Fired when a slice or its legend entry is selected / Вызывается при выборе сегмента или пункта легенды`, properties: [{ name: 'slice', type: 'ChartPieSimpleSlice' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartPieSimpleWikiData: WikiDataItem = {
  component: 'ChartPieSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
