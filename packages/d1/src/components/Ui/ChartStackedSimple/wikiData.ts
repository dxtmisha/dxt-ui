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
  { name: 'data', type: 'ChartStackedSimpleList' },
  { name: 'interactive', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'palettes', type: 'readonly string[]' },
  { name: 'showLegend', type: 'boolean' },
  { name: 'showPercent', type: 'boolean' },
  { name: 'showValues', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'empty', description: `Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'legend', description: `Custom legend slot replacing the built-in legend / Пользовательский слот легенды`, properties: [{ name: 'props', type: '(ChartStackedSimpleLegendSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `Fired when a segment or legend entry is selected / Вызывается при выборе сегмента или пункта легенды`, properties: [{ name: 'segment', type: 'ChartStackedSimpleSegment' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChartStackedSimpleWikiData: WikiDataItem = {
  component: 'ChartStackedSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
