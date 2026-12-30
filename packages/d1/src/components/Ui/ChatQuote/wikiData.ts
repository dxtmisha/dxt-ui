import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'author', type: 'string' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonPropsBasic>' },
  { name: 'clickable', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconQuote', type: 'IconValue<IconProps>' },
  { name: 'iconRemove', type: 'IconValue<IconProps>' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'id', type: 'string' },
  { name: 'inline', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'maxLength', type: 'number' },
  { name: 'messageId', type: 'string' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'removable', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'text', type: 'string' },
  { name: 'textQuote', type: 'TextValue' },
  { name: 'textRemoveQuote', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'author', description: `Custom author header content / Пользовательское содержимое имени автора`, properties: [{ name: 'props', type: '(ChatQuoteSlotData) | undefined' }] },
  { name: 'default', description: `Custom quote text content / Пользовательское содержимое текста цитаты`, properties: [{ name: 'props', type: '(ChatQuoteSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Triggered when a clickable quote body is activated / Вызывается при активации кликабельного тела цитаты`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] },
  { name: 'remove', description: `Triggered when the remove button is clicked / Вызывается при нажатии на кнопку удаления`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatQuoteWikiData: WikiDataItem = {
  component: 'ChatQuote',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
