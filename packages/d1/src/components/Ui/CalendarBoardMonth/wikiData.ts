import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'autoClose', type: 'boolean' },
  { name: 'bordered', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disableFocusReturn', type: 'boolean' },
  { name: 'eventAttrs', type: 'ConstrBind<CalendarEventProps>' },
  { name: 'events', type: 'readonly CalendarBoardEventInput[]' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'fixedWeeks', type: 'boolean' },
  { name: 'highlightWeekends', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'NumberOrStringOrDate' },
  { name: 'maxVisibleEvents', type: 'number' },
  { name: 'min', type: 'NumberOrStringOrDate' },
  { name: 'moreButtonAttrs', type: 'Partial<ButtonProps>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'showOutsideDays', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'textMoreEvents', type: 'TextValue' },
  { name: 'textNoEvents', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'viewDate', type: 'NumberOrStringOrDate' },
  { name: 'weekdayFormat', type: 'string', option: ['long', 'short', 'narrow'] },
  { name: 'weekdaysAttrs', type: 'ConstrBind<CalendarWeekdaysProps>' },
  { name: 'windowAttrs', type: 'ConstrBind<WindowProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'dayExtra', description: `Renders extra markers/badges in a day cell header / Рендерит дополнительные метки в заголовке дня`, properties: [{ name: 'props', type: '(CalendarBoardMonthDayExtraSlot) | undefined' }] },
  { name: 'dayHeader', description: `Customizes the header inside a day cell / Кастомизирует заголовок ячейки дня`, properties: [{ name: 'props', type: '(CalendarBoardMonthDayHeaderSlot) | undefined' }] },
  { name: 'event', description: `Customizes how an individual event pill/bar is rendered / Кастомизирует рендеринг отдельного события`, properties: [{ name: 'props', type: '(CalendarBoardMonthEventSlot) | undefined' }] },
  { name: 'morePopover', description: `Customizes the "+N more" overflow popover contents / Кастомизирует содержимое попапа «+N ещё»`, properties: [{ name: 'props', type: '(CalendarBoardMonthMorePopoverSlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'dayClick', description: `Emitted when a user clicks a day cell / Генерируется при клике по ячейке дня`, properties: [{ name: 'payload', type: 'CalendarBoardDayClickPayload' }] },
  { name: 'eventClick', description: `Emitted when a user clicks an event item / Генерируется при клике по событию`, properties: [{ name: 'payload', type: 'CalendarBoardEventClickPayload' }] },
  { name: 'moreClick', description: `Emitted when a user clicks the "+N more" overflow trigger / Генерируется при клике по кнопке «+N ещё»`, properties: [{ name: 'payload', type: 'CalendarBoardMoreClickPayload' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarBoardMonthWikiData: WikiDataItem = {
  component: 'CalendarBoardMonth',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
