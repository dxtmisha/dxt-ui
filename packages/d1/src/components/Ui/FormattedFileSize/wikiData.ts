import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'formatting', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'unit', type: 'string', option: ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte', 'petabyte'] },
  { name: 'value', type: 'NumberOrString' },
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

export const FormattedFileSizeWikiData: WikiDataItem = {
  component: 'FormattedFileSize',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
