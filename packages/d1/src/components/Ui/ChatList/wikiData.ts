import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'itemAttrs', type: 'ConstrBind<ChatListItemProps>' },
  { name: 'list', type: 'readonly ChatListData[]' },
  { name: 'selected', type: 'ChatListItemId' },
  { name: 'textChatEmpty', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'avatar', description: `Custom avatar of a row / Пользовательский аватар строки`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] },
  { name: 'default', description: `Content after the rows, for example a loading indicator / Содержимое после строк, например индикатор загрузки`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'empty', description: `Empty state content / Содержимое пустого состояния`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'message', description: `Replaces the last message preview of a row / Заменяет превью сообщения строки`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] },
  { name: 'meta', description: `Extra marks next to the time of a row / Дополнительные отметки рядом со временем строки`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'select', description: `A conversation was chosen / Выбран диалог`, properties: [{ name: 'id', type: 'ChatListItemId' }, { name: 'item', type: 'ChatListData' }] },
  { name: 'update:selected', description: `New value of 'selected' / Новое значение 'selected'`, properties: [{ name: 'id', type: 'ChatListItemId' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatListWikiData: WikiDataItem = {
  component: 'ChatList',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
