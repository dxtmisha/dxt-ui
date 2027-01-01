import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'avatar', type: 'string | ConstrBind<AvatarProps>' },
  { name: 'avatarAttrs', type: 'ConstrBind<AvatarProps>' },
  { name: 'badgeAttrs', type: 'ConstrBind<BadgeProps>' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'focus', type: 'boolean' },
  { name: 'href', type: 'string' },
  { name: 'id', type: 'ChatListItemId' },
  { name: 'index', type: 'string | number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'message', type: 'string' },
  { name: 'name', type: 'string' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'selected', type: 'boolean' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textChatTyping', type: 'TextValue' },
  { name: 'textUnread', type: 'TextValue' },
  { name: 'time', type: 'string' },
  { name: 'timeTitle', type: 'string' },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'typing', type: 'boolean' },
  { name: 'unread', type: 'number' },
  { name: 'value', type: 'EventClickValue[\'value\']' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'avatar', description: `Custom avatar / Пользовательский аватар`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] },
  { name: 'default', description: `Replaces the last message preview / Заменяет превью последнего сообщения`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] },
  { name: 'meta', description: `Extra marks next to the time, for example pinned / Дополнительные отметки рядом со временем, например «закреплён»`, properties: [{ name: 'props', type: '(ChatListItemSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatListItemWikiData: WikiDataItem = {
  component: 'ChatListItem',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
