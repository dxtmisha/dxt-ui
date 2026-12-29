import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'format', type: 'string', option: ['numeric', '2-digit', 'long', 'short', 'narrow'] },
  { name: 'formatting', type: 'boolean' },
  { name: 'hour24', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'relative', type: 'boolean' },
  { name: 'relativeLimit', type: 'number' },
  { name: 'type', type: 'string', option: ['full', 'datetime', 'date', 'year-month', 'year', 'month', 'day', 'day-month', 'time', 'hour-minute', 'hour', 'minute', 'second'] },
  { name: 'value', type: 'NumberOrStringOrDate' },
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

export const FormattedDateWikiData: WikiDataItem = {
  component: 'FormattedDate',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
