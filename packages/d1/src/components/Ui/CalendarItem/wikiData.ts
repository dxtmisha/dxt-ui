import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'edgeEnd', type: 'boolean' },
  { name: 'edgeStart', type: 'boolean' },
  { name: 'focused', type: 'boolean' },
  { name: 'hidden', type: 'boolean' },
  { name: 'hoverEnd', type: 'boolean' },
  { name: 'hoverStart', type: 'boolean' },
  { name: 'inHoverRange', type: 'boolean' },
  { name: 'inRange', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'item', type: 'CalendarDayView' },
  { name: 'label', type: 'string | number' },
  { name: 'loading', type: 'unknown' },
  { name: 'outside', type: 'boolean' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'rangeEnd', type: 'boolean' },
  { name: 'rangeStart', type: 'boolean' },
  { name: 'readonly', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'size', type: 'string', option: ['xs', 'sm', 'md', 'lg', 'xl'] },
  { name: 'tabindex', type: 'number' },
  { name: 'today', type: 'boolean' },
  { name: 'value', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom day button content slot / Пользовательский слот содержимого кнопки дня`, properties: [{ name: 'props', type: '(CalendarItemSlotProps) | undefined' }] },
  { name: 'extra', description: `Extra content slot rendered outside the button inside the gridcell / Дополнительный слот содержимого внутри ячейки gridcell`, properties: [{ name: 'props', type: '(CalendarItemSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'focus', description: `Emitted when the day button receives focus / Генерируется при получении фокуса кнопкой дня`, properties: [{ name: 'event', type: 'FocusEvent' }, { name: 'value?', type: 'string | undefined' }] },
  { name: 'hover', description: `Emitted when the pointer enters the day cell / Генерируется при наведении указателя на ячейку дня`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value?', type: 'string | undefined' }] },
  { name: 'select', description: `Emitted when the day button is clicked / Генерируется при клике по кнопке дня`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value?', type: 'string | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarItemWikiData: WikiDataItem = {
  component: 'CalendarItem',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
