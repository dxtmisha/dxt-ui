import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'allowOutsideSelection', type: 'boolean' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonPropsBasic>' },
  { name: 'calendarAttrs', type: 'ConstrBind<CalendarProps>' },
  { name: 'defaultViewMode', type: 'string', option: ['days', 'months', 'years'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'disabledDates', type: 'CalendarDisabledDates' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'fixedWeeks', type: 'boolean' },
  { name: 'hoveredDate', type: 'string' },
  { name: 'iconChevron', type: 'IconValue' },
  { name: 'iconNext', type: 'IconValue' },
  { name: 'iconPrevious', type: 'IconValue' },
  { name: 'iconToday', type: 'IconValue' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<CalendarItemProps>' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'NumberOrStringOrDate' },
  { name: 'maxYear', type: 'number' },
  { name: 'min', type: 'NumberOrStringOrDate' },
  { name: 'minYear', type: 'number' },
  { name: 'modelValue', type: 'CalendarValue' },
  { name: 'motionAxisAttrs', type: 'ConstrBind<MotionAxisPropsBasic>' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'range', type: 'boolean' },
  { name: 'readonly', type: 'boolean' },
  { name: 'scrollbarAttrs', type: 'ConstrBind<ScrollbarPropsBasic>' },
  { name: 'selected', type: 'MotionAxisSelectedValue' },
  { name: 'showOutsideDays', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'showWeekdays', type: 'boolean' },
  { name: 'textCalendar', type: 'TextValue' },
  { name: 'textNextMonth', type: 'TextValue' },
  { name: 'textPreviousMonth', type: 'TextValue' },
  { name: 'textSelectMonth', type: 'TextValue' },
  { name: 'textSelectYear', type: 'TextValue' },
  { name: 'textToday', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'value', type: 'CalendarValue' },
  { name: 'viewDate', type: 'NumberOrStringOrDate' },
  { name: 'viewMode', type: 'string', option: ['days', 'months', 'years'] },
  { name: 'weekdayFormat', type: 'string', option: ['long', 'short', 'narrow'] },
  { name: 'weekdaysAttrs', type: 'ConstrBind<CalendarWeekdaysProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'day', description: `Custom day cell content slot / Пользовательский слот содержимого ячейки дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'dayExtra', description: `Extra content slot rendered inside each day cell / Дополнительный слот внутри ячейки дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'header', description: `Custom header slot overriding default month/year switcher and controls / Пользовательский слот заголовка`, properties: [{ name: 'props', type: '(CalendarSelectViewEvent) | undefined' }] },
  { name: 'weekday', description: `Custom weekday header cell slot / Пользовательский слот ячейки дня недели`, properties: [{ name: 'props', type: '(CalendarWeekdaySlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the value is committed / Генерируется при подтверждении значения`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'hover', description: `Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'date', type: 'string | undefined' }] },
  { name: 'input', description: `Emitted when the value changes from interaction / Генерируется при изменении значения пользователем`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'select', description: `Emitted when a date is selected / Генерируется при выборе даты`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'CalendarValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'CalendarValue' }] },
  { name: 'update:viewDate', description: `Emitted to update viewDate binding / Генерируется для обновления привязки viewDate`, properties: [{ name: 'viewDate', type: 'string' }] },
  { name: 'update:viewMode', description: `Emitted to update viewMode binding / Генерируется для обновления привязки viewMode`, properties: [{ name: 'viewMode', type: 'CalendarSelectViewMode' }] },
  { name: 'viewChange', description: `Emitted when viewed month, year, or mode changes / Генерируется при смене месяца, года или режима`, properties: [{ name: 'event', type: 'CalendarSelectViewEvent' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarSelectWikiData: WikiDataItem = {
  component: 'CalendarSelect',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
