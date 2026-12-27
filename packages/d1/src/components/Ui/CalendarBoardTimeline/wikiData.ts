import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'bordered', type: 'boolean' },
  { name: 'days', type: 'number' },
  { name: 'disabled', type: 'boolean' },
  { name: 'endHour', type: 'number' },
  { name: 'eventAttrs', type: 'ConstrBind<CalendarEventProps>' },
  { name: 'events', type: 'readonly CalendarBoardEventInput[]' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'highlightWeekends', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'locale', type: 'string' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'scrollbarAttrs', type: 'ConstrBind<ScrollbarProps>' },
  { name: 'showNowIndicator', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'startHour', type: 'number' },
  { name: 'textAllDay', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'viewDate', type: 'NumberOrStringOrDate' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'dayHeader', description: `Customizes a day column header / Кастомизирует заголовок колонки дня`, properties: [{ name: 'props', type: '(CalendarBoardTimelineDayHeaderSlot) | undefined' }] },
  { name: 'event', description: `Customizes an event pill or timed block / Кастомизирует отображение события`, properties: [{ name: 'props', type: '(CalendarBoardTimelineEventSlot) | undefined' }] },
  { name: 'timeLabel', description: `Customizes an hour label in the time gutter / Кастомизирует подпись часа на шкале`, properties: [{ name: 'props', type: '(CalendarBoardTimelineTimeLabelSlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'dayClick', description: `Emitted when a user clicks a day header / Генерируется при клике по заголовку дня`, properties: [{ name: 'payload', type: 'CalendarBoardDayClickPayload' }] },
  { name: 'eventClick', description: `Emitted when a user clicks an event item / Генерируется при клике по событию`, properties: [{ name: 'payload', type: 'CalendarBoardEventClickPayload' }] },
  { name: 'slotClick', description: `Emitted when a user clicks an hourly slot cell / Генерируется при клике по часовому слоту`, properties: [{ name: 'payload', type: 'CalendarBoardSlotClickPayload' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarBoardTimelineWikiData: WikiDataItem = {
  component: 'CalendarBoardTimeline',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
