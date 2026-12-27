import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'allowOutsideSelection', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disabledDates', type: 'CalendarDisabledDates' },
  { name: 'firstDayOfWeek', type: 'string', option: ['0', '1', '6', '5'] },
  { name: 'fixedWeeks', type: 'boolean' },
  { name: 'hoveredDate', type: 'string' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<CalendarItemProps>' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'NumberOrStringOrDate' },
  { name: 'min', type: 'NumberOrStringOrDate' },
  { name: 'modelValue', type: 'CalendarValue' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'range', type: 'boolean' },
  { name: 'readonly', type: 'boolean' },
  { name: 'showDays', type: 'boolean' },
  { name: 'showOutsideDays', type: 'boolean' },
  { name: 'showToday', type: 'boolean' },
  { name: 'showWeekdays', type: 'boolean' },
  { name: 'textCalendar', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'value', type: 'CalendarValue' },
  { name: 'viewDate', type: 'NumberOrStringOrDate' },
  { name: 'weekdayFormat', type: 'string', option: ['long', 'short', 'narrow'] },
  { name: 'weekdaysAttrs', type: 'ConstrBind<CalendarWeekdaysProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'day', description: `Custom day cell content slot / Пользовательский слот содержимого ячейки дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'dayExtra', description: `Extra content slot rendered inside the day cell / Дополнительный слот содержимого внутри ячейки дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'weekday', description: `Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели`, properties: [{ name: 'props', type: '(CalendarWeekdaySlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the value is committed / Генерируется при подтверждении значения`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'hover', description: `Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения в режиме диапазона`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'date', type: 'string | undefined' }] },
  { name: 'input', description: `Emitted when the value changes from user interaction / Генерируется при изменении значения пользователем`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'navigate', description: `Emitted when keyboard navigation requests another month / Генерируется при запросе перехода на другой месяц с клавиатуры`, properties: [{ name: 'event', type: 'CalendarNavigateEvent' }] },
  { name: 'select', description: `Emitted when a date is selected / Генерируется при выборе даты`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'CalendarValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'CalendarValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarWikiData: WikiDataItem = {
  component: 'Calendar',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
