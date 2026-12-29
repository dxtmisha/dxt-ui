import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'activeIndex', type: 'number' },
  { name: 'adaptive', type: 'string', option: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'container', type: 'string', option: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'data', type: 'ChartTreemapSimpleList' },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'palettes', type: 'readonly string[]' },
  { name: 'showPercent', type: 'boolean' },
  { name: 'showValue', type: 'boolean' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' },
  { name: 'unit', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'empty', description: `Custom empty state slot / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'tile', description: `Custom tile content slot / Пользовательский слот содержимого плитки`, properties: [{ name: 'props', type: '(ChartTreemapSimpleTileSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `Fired when a treemap tile is clicked or activated via keyboard / Вызывается при выборе прямоугольника treemap`, properties: [{ name: 'tile', type: 'ChartTreemapSimpleTile' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartTreemapSimpleWikiData: WikiDataItem = {
  component: 'ChartTreemapSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
