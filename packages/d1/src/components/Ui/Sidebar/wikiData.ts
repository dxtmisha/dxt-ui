import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'string', option: ['staticAlways', 'staticSm', 'staticMd', 'staticLg', 'staticXl', 'static2xl'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'container', type: 'string', option: ['staticSm', 'staticMd', 'staticLg', 'staticXl', 'static2xl'] },
  { name: 'modelOpen', type: 'boolean' },
  { name: 'open', type: 'boolean' },
  { name: 'side', type: 'string', option: ['left', 'right'] },
  { name: 'tag', type: 'string' },
  { name: 'textNavigation', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Content of the panel / Содержимое панели`, properties: [{ name: 'props', type: '(SidebarSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'update:modelOpen', properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:open', properties: [{ name: 'value', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const SidebarWikiData: WikiDataItem = {
  component: 'Sidebar',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
