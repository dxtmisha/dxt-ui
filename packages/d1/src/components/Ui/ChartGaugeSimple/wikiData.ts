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
  { name: 'data', type: 'ChartGaugeSimpleList' },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'legendPosition', type: 'string', option: ['bottom', 'right'] },
  { name: 'max', type: 'number' },
  { name: 'min', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'palettes', type: 'readonly string[]' },
  { name: 'ringGap', type: 'number' },
  { name: 'rounded', type: 'boolean' },
  { name: 'shape', type: 'string', option: ['arch', 'semicircle', 'circle'] },
  { name: 'showLegend', type: 'boolean' },
  { name: 'showPercent', type: 'boolean' },
  { name: 'strokeWidth', type: 'number' },
  { name: 'target', type: 'number' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' },
  { name: 'unit', type: 'string' },
  { name: 'value', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'center', description: `Custom center KPI display slot / Пользовательский слот центра спидометра`, properties: [{ name: 'props', type: '(ChartGaugeSimpleCenterSlotProps) | undefined' }] },
  { name: 'empty', description: `Custom empty state slot / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'legend', description: `Custom legend slot / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(ChartGaugeSimpleLegendSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `Fired when a gauge ring or legend entry is selected / Вызывается при выборе кольца или элемента легенды`, properties: [{ name: 'ring', type: 'ChartGaugeSimpleRing' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartGaugeSimpleWikiData: WikiDataItem = {
  component: 'ChartGaugeSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
