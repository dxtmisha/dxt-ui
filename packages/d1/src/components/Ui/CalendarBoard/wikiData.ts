import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'bordered', type: 'boolean' },
  { name: 'dayAttrs', type: 'ConstrBind<CalendarBoardDayProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'endHour', type: 'number' },
  { name: 'events', type: 'readonly CalendarBoardEventInput[]' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'fixedWeeks', type: 'boolean' },
  { name: 'highlightWeekends', type: 'boolean' },
  { name: 'iconNext', type: 'IconValue' },
  { name: 'iconPrevious', type: 'IconValue' },
  { name: 'iconToday', type: 'IconValue' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'locale', type: 'string' },
  { name: 'maxVisibleEvents', type: 'number' },
  { name: 'monthAttrs', type: 'ConstrBind<CalendarBoardMonthProps>' },
  { name: 'navigationButtonAttrs', type: 'Partial<ButtonProps>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'showDay', type: 'boolean' },
  { name: 'showMonth', type: 'boolean' },
  { name: 'showNowIndicator', type: 'boolean' },
  { name: 'showOutsideDays', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'showWeek', type: 'boolean' },
  { name: 'showYear', type: 'boolean' },
  { name: 'startHour', type: 'number' },
  { name: 'textAllDay', type: 'TextValue' },
  { name: 'textCalendar', type: 'TextValue' },
  { name: 'textDay', type: 'TextValue' },
  { name: 'textMonth', type: 'TextValue' },
  { name: 'textMoreEvents', type: 'TextValue' },
  { name: 'textNext', type: 'TextValue' },
  { name: 'textNoEvents', type: 'TextValue' },
  { name: 'textPrevious', type: 'TextValue' },
  { name: 'textToday', type: 'TextValue' },
  { name: 'textWeek', type: 'TextValue' },
  { name: 'textYear', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'view', type: 'string', option: ['day', 'week', 'month', 'year'] },
  { name: 'viewDate', type: 'NumberOrStringOrDate' },
  { name: 'views', type: 'readonly CalendarBoardView[]' },
  { name: 'viewsAttrs', type: 'ConstrBind<CalendarBoardViewsProps>' },
  { name: 'weekAttrs', type: 'ConstrBind<CalendarBoardWeekProps>' },
  { name: 'yearAttrs', type: 'ConstrBind<CalendarBoardYearProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'dayExtra', description: `Extra markers in Month day cell header / Дополнительные метки в заголовке ячейки дня`, properties: [{ name: 'props', type: '(CalendarBoardMonthDayExtraSlot) | undefined' }] },
  { name: 'dayHeader', description: `Customizes Month day cell header / Кастомизирует заголовок ячейки дня в виде месяца`, properties: [{ name: 'props', type: '(CalendarBoardMonthDayHeaderSlot) | undefined' }] },
  { name: 'event', description: `Customizes event pill/card rendering across Month, Week, and Day views / Кастомизирует рендеринг события`, properties: [{ name: 'props', type: '(CalendarBoardMonthEventSlot | CalendarBoardTimelineEventSlot) | undefined' }] },
  { name: 'morePopover', description: `Customizes Month overflow popover / Кастомизирует попап «+N ещё»`, properties: [{ name: 'props', type: '(CalendarBoardMonthMorePopoverSlot) | undefined' }] },
  { name: 'timeLabel', description: `Customizes timeline hour labels / Кастомизирует подписи часов в расписании`, properties: [{ name: 'props', type: '(CalendarBoardTimelineTimeLabelSlot) | undefined' }] },
  { name: 'toolbarCenter', description: `Custom center toolbar slot overriding the default CalendarBoardViews switcher / Слот центра тулбара, заменяющий CalendarBoardViews`, properties: [{ name: 'props', type: '(CalendarBoardToolbarSlot) | undefined' }] },
  { name: 'toolbarEnd', description: `Extra content at the end of the toolbar (e.g. search or filter) / Доп. контент в конце тулбара`, properties: [{ name: 'props', type: '(CalendarBoardToolbarSlot) | undefined' }] },
  { name: 'toolbarStart', description: `Extra content at the start of the toolbar (e.g. add button) / Доп. контент в начале тулбара`, properties: [{ name: 'props', type: '(CalendarBoardToolbarSlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'dayClick', description: `Emitted when a user clicks a day cell or day header / Генерируется при клике по дню`, properties: [{ name: 'payload', type: 'CalendarBoardDayClickPayload' }] },
  { name: 'eventClick', description: `Emitted when a user clicks an event / Генерируется при клике по событию`, properties: [{ name: 'payload', type: 'CalendarBoardEventClickPayload' }] },
  { name: 'moreClick', description: `Emitted when a user clicks "+N more" in Month view / Генерируется при клике по «+N ещё»`, properties: [{ name: 'payload', type: 'CalendarBoardMoreClickPayload' }] },
  { name: 'navigate', description: `Emitted when view or anchor date changes via toolbar or drill-down / Генерируется при навигации`, properties: [{ name: 'payload', type: 'CalendarBoardNavigatePayload' }] },
  { name: 'slotClick', description: `Emitted when a user clicks an hour slot in Day/Week view / Генерируется при клике по часовому слоту`, properties: [{ name: 'payload', type: 'CalendarBoardSlotClickPayload' }] },
  { name: 'update:view', description: `Two-way binding update for view / Обновление активного режима просмотра`, properties: [{ name: 'view', type: 'CalendarBoardView' }] },
  { name: 'update:viewDate', description: `Two-way binding update for viewDate / Обновление активной опорной даты`, properties: [{ name: 'date', type: 'string' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarBoardWikiData: WikiDataItem = {
  component: 'CalendarBoard',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
