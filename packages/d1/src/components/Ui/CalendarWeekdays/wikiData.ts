import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'locale', type: 'string' },
  { name: 'weekdayFormat', type: 'string', option: ['long', 'short', 'narrow'] },
  { name: 'weekdays', type: 'readonly CalendarWeekdayItem[]' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели`, properties: [{ name: 'props', type: '(CalendarWeekdaySlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const CalendarWeekdaysWikiData: WikiDataItem = {
  component: 'CalendarWeekdays',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
