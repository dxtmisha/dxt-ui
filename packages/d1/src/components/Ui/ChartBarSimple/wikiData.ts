import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'string', option: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'barGap', type: 'number' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'container', type: 'string', option: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'] },
  { name: 'data', type: 'ChartBarSimpleList' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'maxItems', type: 'number' },
  { name: 'minBarWidth', type: 'number' },
  { name: 'orientation', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'showPercent', type: 'boolean' },
  { name: 'textChart', type: 'TextValue' },
  { name: 'textNoData', type: 'TextValue' },
  { name: 'width', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'empty', description: `Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const ChartBarSimpleWikiData: WikiDataItem = {
  component: 'ChartBarSimple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
