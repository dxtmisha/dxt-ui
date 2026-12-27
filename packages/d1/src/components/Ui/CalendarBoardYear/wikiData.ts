import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'calendarAttrs', type: 'ConstrBind<CalendarProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'events', type: 'readonly CalendarBoardEventInput[]' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'NumberOrStringOrDate' },
  { name: 'maxDots', type: 'number' },
  { name: 'min', type: 'NumberOrStringOrDate' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'range', type: 'boolean' },
  { name: 'readonly', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'viewDate', type: 'NumberOrStringOrDate' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'dayClick', description: `Emitted when a user clicks a day inside a mini-month / Генерируется при клике по дню внутри мини-месяца`, properties: [{ name: 'payload', type: 'CalendarBoardDayClickPayload' }] },
  { name: 'monthClick', description: `Emitted when a user clicks a month header to drill into that month / Генерируется при клике по заголовку месяца`, properties: [{ name: 'payload', type: 'CalendarBoardYearMonthClickPayload' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarBoardYearWikiData: WikiDataItem = {
  component: 'CalendarBoardYear',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
