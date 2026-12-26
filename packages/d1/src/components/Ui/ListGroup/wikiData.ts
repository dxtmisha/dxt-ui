import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'disabled', type: 'boolean' },
  { name: 'divider', type: 'boolean' },
  { name: 'open', type: 'boolean' },
  { name: 'roleBody', type: 'string' },
  { name: 'roleHead', type: 'string' },
  { name: 'tagBody', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'head', description: `Slot for the group header/ Слот для заголовка группы`, properties: [{ name: 'props', type: '(ListGroupSlotsPropsInclude) | undefined' }] },
  { name: 'list', description: `Slot for the group list content/ Слот для содержимого списка группы`, properties: [{ name: 'props', type: '(any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const ListGroupWikiData: WikiDataItem = {
  component: 'ListGroup',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
