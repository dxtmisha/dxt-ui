import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'format', type: 'string', option: ['long', 'short', 'narrow'] },
  { name: 'formatting', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'type', type: 'string', option: ['conjunction', 'disjunction', 'unit'] },
  { name: 'value', type: 'readonly string[]' },
  { name: 'valueInvalid', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const FormattedListWikiData: WikiDataItem = {
  component: 'FormattedList',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
