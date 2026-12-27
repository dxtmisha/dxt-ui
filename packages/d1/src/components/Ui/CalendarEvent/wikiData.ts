import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'allDay', type: 'boolean' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'card', type: 'boolean' },
  { name: 'compact', type: 'boolean' },
  { name: 'continuedEnd', type: 'boolean' },
  { name: 'continuedStart', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'dot', type: 'boolean' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'loading', type: 'unknown' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'tag', type: 'string', option: ['button', 'div', 'a'] },
  { name: 'time', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom content inside the event item / Пользовательское содержимое внутри элемента события`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Emitted when the event item is clicked while interactive / Генерируется при клике по активному элементу события`, properties: [{ name: 'event', type: 'MouseEvent' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarEventWikiData: WikiDataItem = {
  component: 'CalendarEvent',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
